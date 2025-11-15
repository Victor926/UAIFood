// src/controllers/orderController.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const createOrder = async (req, res) => {
    const { userClientId, paymentMethod, status, items } = req.body;
    
    // CORREÇÃO: Usar list_item do request body em vez de valor fixo
    const orderItemsData = items.map(item => ({
        quantity: item.quantity,
        list_item: item.list_item || "Detalhes do item", // Valor padrão apenas se não fornecido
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
            include: { 
                userClient: { select: { id: true, name: true, email: true } },
                orderItems: { include: { item: true } }
            }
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
    const { items, ...updateData } = req.body;
    
    if (Object.keys(updateData).length === 0) {
        return res.status(400).json({ error: 'Nenhum campo fornecido para atualização.' });
    }

    try {
        const updatedOrder = await prisma.order.update({
            where: { id: id },
            data: updateData,
            include: { 
                userClient: { select: { id: true, name: true, email: true } },
                orderItems: { include: { item: true } }
            }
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

    try {
        await prisma.orderItem.deleteMany({ where: { orderId: id } });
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