// src/controllers/orderController.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const createOrder = async (req, res) => {
    // Campos garantidos e formatados pelo Zod na camada de Rota
    const { userClientId, paymentMethod, status, items } = req.body; 
    
    // Converte a lista de itens para o formato que o Prisma entende para criação aninhada
    const orderItemsData = items.map(item => ({
        quantity: item.quantity,
        list_item: item.list_item || "Detalhes não informados",
        item: {
            connect: { id: item.itemId }
        }
    }));

    try {
        const newOrder = await prisma.order.create({
            data: { 
                userClient: { connect: { id: userClientId } },
                paymentMethod,
                status,
                orderItems: {
                    create: orderItemsData
                }
            },
            include: { orderItems: { include: { item: true } } }
        });
        res.status(201).json(newOrder);
    } catch (error) {
        if (error.code === 'P2003') { 
            return res.status(404).json({ error: 'Usuário ou Item(s) fornecido(s) não existe(m).' });
        }
        res.status(500).json({ error: 'Erro ao criar o pedido.' });
    }
};

const listOrders = async (req, res) => {
    try {
        const orders = await prisma.order.findMany({
            include: { 
                userClient: { select: { id: true, name: true, email: true } },
                orderItems: { include: { item: true } }
            } 
        });
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar pedidos.' });
    }
};

const getOrderById = async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID de Pedido inválido.' });

    try {
        const order = await prisma.order.findUnique({
            where: { id: id },
            include: { 
                userClient: { select: { id: true, name: true, email: true } },
                orderItems: { include: { item: true } }
            }
        });

        if (!order) return res.status(404).json({ error: 'Pedido não encontrado.' });
        
        res.status(200).json(order);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar pedido.' });
    }
};

const updateOrder = async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID de Pedido inválido.' });
    
    const { items, ...updateData } = req.body; 
    
    if (Object.keys(updateData).length === 0) {
        return res.status(400).json({ error: 'Nenhum campo fornecido para atualização.' });
    }

    try {
        const updatedOrder = await prisma.order.update({
            where: { id: id },
            data: updateData
        });
        res.status(200).json(updatedOrder);
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ error: 'Pedido não encontrado para atualização.' });
        }
        res.status(500).json({ error: 'Erro ao atualizar o pedido.' });
    }
};

const deleteOrder = async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID de Pedido inválido.' });

    try {
        // Exclui OrderItems primeiro para evitar erro de chave estrangeira
        await prisma.orderItem.deleteMany({ where: { orderId: id } });
        // Exclui a Order principal
        await prisma.order.delete({ where: { id: id } });
        
        res.status(200).json({ message: 'Pedido excluído com sucesso.' });
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ error: 'Pedido não encontrado para exclusão.' });
        }
        res.status(500).json({ error: 'Erro ao excluir o pedido.' });
    }
};

module.exports = {
    createOrder,
    listOrders,
    getOrderById,
    updateOrder,
    deleteOrder
};