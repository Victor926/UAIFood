// src/controllers/itemController.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const createItem = async (req, res) => {
    // Campos garantidos pelo Zod na camada de Rota
    const { description, unitPrice, categoryId } = req.body;
    
    try {
        const newItem = await prisma.item.create({
            data: { 
                description, 
                unitPrice, 
                // Cria a relação com a Categoria
                category: { connect: { id: categoryId } }
            }
        });
        res.status(201).json(newItem);
    } catch (error) {
        if (error.code === 'P2003') { 
            return res.status(404).json({ error: 'A Categoria com o ID fornecido não existe.' });
        }
        res.status(500).json({ error: 'Erro ao criar o item.' });
    }
};

const listItems = async (req, res) => {
    try {
        const items = await prisma.item.findMany({
            // Inclui a Categoria relacionada
            include: { category: { select: { id: true, description: true } } } 
        });
        res.status(200).json(items);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar itens.' });
    }
};

const getItemById = async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID de Item inválido.' });

    try {
        const item = await prisma.item.findUnique({
            where: { id: id },
            include: { category: { select: { id: true, description: true } } }
        });

        if (!item) return res.status(404).json({ error: 'Item não encontrado.' });
        
        res.status(200).json(item);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar item.' });
    }
};

const updateItem = async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID de Item inválido.' });
    
    const updateData = req.body; 

    if (Object.keys(updateData).length === 0) {
        return res.status(400).json({ error: 'Nenhum campo fornecido para atualização.' });
    }

    // Reestrutura a relação se a categoria for atualizada
    if (updateData.categoryId) {
        updateData.category = { connect: { id: updateData.categoryId } };
        delete updateData.categoryId;
    }

    try {
        const updatedItem = await prisma.item.update({
            where: { id: id },
            data: updateData
        });
        res.status(200).json(updatedItem);
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ error: 'Item não encontrado para atualização.' });
        }
        if (error.code === 'P2003') { 
            return res.status(404).json({ error: 'A nova Categoria com o ID fornecido não existe.' });
        }
        res.status(500).json({ error: 'Erro ao atualizar o item.' });
    }
};

const deleteItem = async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID de Item inválido.' });

    try {
        await prisma.item.delete({ where: { id: id } });
        res.status(200).json({ message: 'Item excluído com sucesso.' });
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ error: 'Item não encontrado para exclusão.' });
        }
        res.status(500).json({ error: 'Erro ao excluir o item.' });
    }
};

module.exports = {
    createItem,
    listItems,
    getItemById,
    updateItem,
    deleteItem
};