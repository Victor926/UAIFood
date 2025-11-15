// src/controllers/categoryController.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const createCategory = async (req, res) => {
    const { description } = req.body;
    
    try {
        const newCategory = await prisma.category.create({
            data: { description }
        });
        res.status(201).json(newCategory);
    } catch (error) {
        if (error.code === 'P2002') {
            return res.status(409).json({ error: 'Categoria já existe.' });
        }
        res.status(500).json({ error: 'Erro ao criar a categoria.' });
    }
};

const listCategories = async (req, res) => {
    try {
        const categories = await prisma.category.findMany();
        res.status(200).json(categories);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar categorias.' });
    }
};

const getCategoryById = async (req, res) => {
    const id = parseInt(req.params.id);

    try {
        const category = await prisma.category.findUnique({
            where: { id: id }
        });
        if (!category) return res.status(404).json({ error: 'Categoria não encontrada.' });
        res.status(200).json(category);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar categoria.' });
    }
};

const updateCategory = async (req, res) => {
    const id = parseInt(req.params.id);
    const updateData = req.body;

    if (Object.keys(updateData).length === 0) {
        return res.status(400).json({ error: 'Nenhum campo fornecido para atualização.' });
    }

    try {
        const updatedCategory = await prisma.category.update({
            where: { id: id },
            data: updateData
        });
        res.status(200).json(updatedCategory);
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ error: 'Categoria não encontrada para atualização.' });
        }
        res.status(500).json({ error: 'Erro ao atualizar a categoria.' });
    }
};

const deleteCategory = async (req, res) => {
    const id = parseInt(req.params.id);

    try {
        await prisma.category.delete({ where: { id: id } });
        res.status(200).json({ message: 'Categoria excluída com sucesso.' });
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ error: 'Categoria não encontrada para exclusão.' });
        }
        res.status(500).json({ error: 'Erro ao excluir a categoria.' });
    }
};

module.exports = {
    createCategory,
    listCategories,
    getCategoryById,
    updateCategory,
    deleteCategory
};