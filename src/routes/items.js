// src/routes/items.js

import express from "express";
import { validate } from "../middlewares/validate.js";
import { ItemSchema, ItemUpdateSchema } from "../schemas/itemSchema.js";
import * as itemController from "../controllers/itemController.js";

const router = express.Router();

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
router.get('/:id', itemController.getItemById);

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
router.put('/:id', validate(ItemUpdateSchema), itemController.updateItem);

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
router.delete('/:id', itemController.deleteItem);

export default router;
