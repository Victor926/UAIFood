// src/routes/addresses.js

const express = require('express');
const router = express.Router();
const addressController = require('../controllers/addressController');
const { AddressSchema, AddressUpdateSchema } = require('../schemas/addressSchema');

// Middleware de Validação Reutilizável
const validate = (schema) => (req, res, next) => {
  try {
    schema.parse(req.body);
    next();
  } catch (error) {
    return res.status(400).json({
      error: 'Dados de endereço inválidos.',
      details: error.errors
    });
  }
};

/**
 * @swagger
 * tags:
 *   name: Addresses
 *   description: Gerenciamento de endereços de entrega dos usuários.
 */

// 1. POST /addresses - CRIAR
/**
 * @swagger
 * /addresses:
 *   post:
 *     tags: [Addresses]
 *     summary: Cria um novo endereço para um usuário.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Address'
 *     responses:
 *       201:
 *         description: Endereço criado com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Address'
 *       400:
 *         description: Dados inválidos (Zod) ou campos obrigatórios ausentes.
 *       404:
 *         description: Usuário não encontrado para vincular o endereço.
 */
router.post('/', validate(AddressSchema), addressController.createAddress);


// 2. GET /addresses - LISTAR TODOS
/**
 * @swagger
 * /addresses:
 *   get:
 *     tags: [Addresses]
 *     summary: Lista todos os endereços registrados.
 *     responses:
 *       200:
 *         description: Lista de endereços retornada com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Address'
 *       500:
 *         description: Erro interno do servidor.
 */
router.get('/', addressController.listAddresses);


// 3. GET /addresses/{id} - BUSCAR POR ID
/**
 * @swagger
 * /addresses/{id}:
 *   get:
 *     tags: [Addresses]
 *     summary: Busca um endereço específico pelo ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do endereço a ser buscado.
 *     responses:
 *       200:
 *         description: Dados do endereço retornados.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Address'
 *       400:
 *         description: ID inválido.
 *       404:
 *         description: Endereço não encontrado.
 */
router.get('/:id', addressController.getAddressById);


// 4. PUT /addresses/{id} - ATUALIZAR
/**
 * @swagger
 * /addresses/{id}:
 *   put:
 *     tags: [Addresses]
 *     summary: Atualiza um endereço existente.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do endereço a ser atualizado.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Address'
 *     responses:
 *       200:
 *         description: Endereço atualizado com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Address'
 *       400:
 *         description: Dados inválidos (Zod) ou ID inválido.
 *       404:
 *         description: Endereço não encontrado ou novo userId inválido.
 */
router.put('/:id', validate(AddressUpdateSchema), addressController.updateAddress);


// 5. DELETE /addresses/{id} - DELETAR
/**
 * @swagger
 * /addresses/{id}:
 *   delete:
 *     tags: [Addresses]
 *     summary: Exclui um endereço pelo ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do endereço a ser excluído.
 *     responses:
 *       200:
 *         description: Endereço excluído com sucesso.
 *       400:
 *         description: ID inválido.
 *       404:
 *         description: Endereço não encontrado.
 */
router.delete('/:id', addressController.deleteAddress);

module.exports = router;
