// src/routes/items.js

const express = require('express');
const router = express.Router();
const validate = require('../middlewares/validate').validate;
const validateId = require('../middlewares/validateId');
const itemController = require('../controllers/itemController');
const { ItemSchema, ItemUpdateSchema } = require('../schemas/itemSchema');

/**
 * @swagger
 * tags:
 *   name: Items
 *   description: Gerenciamento de itens e produtos do menu.
 */

// 1. POST /items - CRIAR
/**
 * @swagger
 * /items:
 *   post:
 *     tags: [Items]
 *     summary: Cria um novo item (produto) no menu.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Item'
 *     responses:
 *       201:
 *         description: Item criado com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Item'
 *       400:
 *         description: Dados inválidos (Zod) ou campos ausentes.
 *       404:
 *         description: Categoria não encontrada para vincular o item.
 */
router.post('/', validate(ItemSchema), itemController.createItem);

// 2. GET /items - LISTAR TODOS
/**
 * @swagger
 * /items:
 *   get:
 *     tags: [Items]
 *     summary: Lista todos os itens do menu.
 *     responses:
 *       200:
 *         description: Lista de itens retornada com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Item'
 *       500:
 *         description: Erro interno do servidor.
 */
router.get('/', itemController.listItems);

// 3. GET /items/{id} - BUSCAR POR ID
/**
 * @swagger
 * /items/{id}:
 *   get:
 *     tags: [Items]
 *     summary: Busca um item específico pelo ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do item a ser buscado.
 *     responses:
 *       200:
 *         description: Dados do item retornados.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Item'
 *       400:
 *         description: ID inválido.
 *       404:
 *         description: Item não encontrado.
 */
router.get('/:id', validateId, itemController.getItemById);

// 4. PUT /items/{id} - ATUALIZAR
/**
 * @swagger
 * /items/{id}:
 *   put:
 *     tags: [Items]
 *     summary: Atualiza um item existente.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do item a ser atualizado.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Item'
 *     responses:
 *       200:
 *         description: Item atualizado com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Item'
 *       400:
 *         description: Dados inválidos (Zod) ou ID inválido.
 *       404:
 *         description: Item ou nova Categoria não encontrada.
 */
router.put('/:id', validateId, validate(ItemUpdateSchema), itemController.updateItem);

// 5. DELETE /items/{id} - DELETAR
/**
 * @swagger
 * /items/{id}:
 *   delete:
 *     tags: [Items]
 *     summary: Exclui um item pelo ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do item a ser excluído.
 *     responses:
 *       200:
 *         description: Item excluído com sucesso.
 *       400:
 *         description: ID inválido.
 *       404:
 *         description: Item não encontrado.
 */
router.delete('/:id', validateId, itemController.deleteItem);

module.exports = router;