// src/routes/categories.js

const express = require('express');
const router = express.Router();
const { validate } = require('../middlewares/validate');
const validateId = require('../middlewares/validateId');
const categoryController = require('../controllers/categoryController');
const { CategorySchema, CategoryUpdateSchema } = require('../schemas/categorySchema');

/**
 * @swagger
 * tags:
 *   - name: Categories
 *     description: Gerenciamento de categorias de itens (ex: Lanches, Bebidas)
 */

// 1. POST /categories - CRIAR
/**
 * @swagger
 * /categories:
 *   post:
 *     tags:
 *       - Categories
 *     summary: Cria uma nova categoria.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - description
 *             properties:
 *               description:
 *                 type: string
 *                 example: Pizzas Doces
 *     responses:
 *       201:
 *         description: Categoria criada com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Category'
 *       400:
 *         description: Dados inválidos (falha na validação Zod).
 *       409:
 *         description: Conflito. Categoria já existe (violação de UNIQUE).
 */
router.post('/', validate(CategorySchema), categoryController.createCategory);

// 2. GET /categories - LISTAR TODOS
/**
 * @swagger
 * /categories:
 *   get:
 *     tags:
 *       - Categories
 *     summary: Lista todas as categorias.
 *     responses:
 *       200:
 *         description: Lista de categorias retornada com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Category'
 *       500:
 *         description: Erro interno do servidor.
 */
router.get('/', categoryController.listCategories);

// 3. GET /categories/{id} - BUSCAR POR ID
/**
 * @swagger
 * /categories/{id}:
 *   get:
 *     tags:
 *       - Categories
 *     summary: Busca uma categoria específica pelo ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID da categoria a ser buscada.
 *     responses:
 *       200:
 *         description: Dados da categoria retornados.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Category'
 *       400:
 *         description: ID inválido.
 *       404:
 *         description: Categoria não encontrada.
 */
router.get('/:id', validateId, categoryController.getCategoryById);

// 4. PUT /categories/{id} - ATUALIZAR
/**
 * @swagger
 * /categories/{id}:
 *   put:
 *     tags:
 *       - Categories
 *     summary: Atualiza uma categoria existente.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID da categoria a ser atualizada.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Category'
 *     responses:
 *       200:
 *         description: Categoria atualizada com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Category'
 *       400:
 *         description: Dados inválidos (Zod) ou ID inválido.
 *       404:
 *         description: Categoria não encontrada.
 */
router.put('/:id', validateId, validate(CategoryUpdateSchema), categoryController.updateCategory);

// 5. DELETE /categories/{id} - DELETAR
/**
 * @swagger
 * /categories/{id}:
 *   delete:
 *     tags:
 *       - Categories
 *     summary: Exclui uma categoria pelo ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID da categoria a ser excluída.
 *     responses:
 *       200:
 *         description: Categoria excluída com sucesso.
 *       400:
 *         description: ID inválido.
 *       404:
 *         description: Categoria não encontrada.
 */
router.delete('/:id', validateId, categoryController.deleteCategory);

module.exports = router;