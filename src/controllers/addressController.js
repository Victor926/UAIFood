// src/controllers/addressController.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const createAddress = async (req, res) => {
    // Todos os campos, incluindo userId, são garantidos pelo Zod na rota.
    const { street, number, district, city, state, zipCode, userId } = req.body;
    
    try {
        const newAddress = await prisma.address.create({
            data: { 
                street, number, district, city, state, zipCode,
                user: { connect: { id: userId } } // Liga ao User
            }
        });
        res.status(201).json(newAddress);
    } catch (error) {
        if (error.code === 'P2003') { 
            return res.status(404).json({ error: 'O usuário com o ID fornecido não existe.' });
        }
        res.status(500).json({ error: 'Erro ao criar o endereço.' });
    }
};

const listAddresses = async (req, res) => {
    try {
        const addresses = await prisma.address.findMany({
            include: { user: { select: { id: true, name: true, email: true } } }
        });
        res.status(200).json(addresses);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar endereços.' });
    }
};

const getAddressById = async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID de Endereço inválido.' });

    try {
        const address = await prisma.address.findUnique({
            where: { id: id },
            include: { user: { select: { id: true, name: true, email: true } } }
        });

        if (!address) return res.status(404).json({ error: 'Endereço não encontrado.' });
        
        res.status(200).json(address);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar endereço.' });
    }
};

const updateAddress = async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID de Endereço inválido.' });
    
    const updateData = req.body; 

    if (Object.keys(updateData).length === 0) {
        return res.status(400).json({ error: 'Nenhum campo fornecido para atualização.' });
    }

    try {
        const updatedAddress = await prisma.address.update({
            where: { id: id },
            data: updateData
        });
        res.status(200).json(updatedAddress);
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ error: 'Endereço não encontrado para atualização.' });
        }
        if (error.code === 'P2003') {
            return res.status(404).json({ error: 'O novo userId fornecido não existe.' });
        }
        res.status(500).json({ error: 'Erro ao atualizar o endereço.' });
    }
};

const deleteAddress = async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: 'ID de Endereço inválido.' });

    try {
        await prisma.address.delete({ where: { id: id } });
        res.status(200).json({ message: 'Endereço excluído com sucesso.' });
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ error: 'Endereço não encontrado para exclusão.' });
        }
        res.status(500).json({ error: 'Erro ao excluir o endereço.' });
    }
};

module.exports = {
    createAddress,
    listAddresses,
    getAddressById,
    updateAddress,
    deleteAddress
};