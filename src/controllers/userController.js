// src/controllers/userController.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// A função 'createUser' agora só recebe (req, res)
const createUser = async (req, res) => {
    const { name, email, password, phone, userType } = req.body;
    
    try {
        const newUser = await prisma.user.create({
            data: { name, email, password, phone, userType: userType ? userType.toUpperCase() : 'CLIENT' }
        });
        
        const { password: _, ...userWithoutPassword } = newUser;
        res.status(201).json(userWithoutPassword);
    } catch (error) {
        if (error.code === 'P2002' && error.meta.target.includes('email')) {
            return res.status(409).json({ error: 'E-mail já está em uso.' });
        }
        res.status(500).json({ error: 'Erro ao criar o usuário.' });
    }
};

const listUsers = async (req, res) => {
    try {
        const users = await prisma.user.findMany({
            select: { 
                id: true, name: true, email: true, phone: true, userType: true, createdAt: true, updatedAt: true,
                addresses: true
            }
        });
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar usuários.' });
    }
};

const getUserById = async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

    try {
        const user = await prisma.user.findUnique({
            where: { id: id },
            select: { 
                id: true, name: true, email: true, phone: true, userType: true, createdAt: true, updatedAt: true,
                addresses: true
            }
        });
        if (!user) return res.status(404).json({ error: 'Usuário não encontrado.' });
        
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar usuário.' });
    }
};

const updateUser = async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });
    
    const updateData = req.body;
    if (updateData.userType) {
        updateData.userType = updateData.userType.toUpperCase();
    }
    if (Object.keys(updateData).length === 0) {
        return res.status(400).json({ error: 'Nenhum campo fornecido para atualização.' });
    }

    try {
        const updatedUser = await prisma.user.update({
            where: { id: id },
            data: updateData,
            select: { 
                id: true, name: true, email: true, phone: true, userType: true, createdAt: true, updatedAt: true,
            }
        });
        res.status(200).json(updatedUser);
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ error: 'Usuário não encontrado para atualização.' });
        }
        if (error.code === 'P2002' && error.meta.target.includes('email')) {
            return res.status(409).json({ error: 'E-mail já está em uso por outro usuário.' });
        }
        res.status(500).json({ error: 'Erro ao atualizar o usuário.' });
    }
};

const deleteUser = async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

    try {
        await prisma.user.delete({ where: { id: id } });
        res.status(200).json({ message: 'Usuário excluído com sucesso.' });
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ error: 'Usuário não encontrado para exclusão.' });
        }
        res.status(500).json({ error: 'Erro ao excluir o usuário.' });
    }
};

module.exports = {
    createUser,
    listUsers,
    getUserById,
    updateUser,
    deleteUser
};