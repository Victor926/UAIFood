const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');
const { CategorySchema, CategoryUpdateSchema } = require('../schemas/categorySchema');

// Middleware de Validação Reutilizável
const validate = (schema) => (req, res, next) => {
    try {
        schema.parse(req.body);
        next();
    } catch (error) {
        return res.status(400).json({
            error: 'Dados de categoria inválidos.',
            details: error.errors,
        });
    }
};

/**
 * @swagger
 * tags:
 *   - name: Categories
 *     description: Gerenciamento de categorias de itens (ex: Lanches, Bebidas)
 */

/**
 * @swagger
 * /categories:
 *   post:
 *     tags: [Categories]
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

/**
 * @swagger
 * /categories:
 *   get:
 *     tags: [Categories]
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

/**
 * @swagger
 * /categories/{id}:
 *   get:
 *     tags: [Categories]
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
router.get('/:id', categoryController.getCategoryById);

/**
 * @swagger
 * /categories/{id}:
 *   put:
 *     tags: [Categories]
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
router.put('/:id', validate(CategoryUpdateSchema), categoryController.updateCategory);

/**
 * @swagger
 * /categories/{id}:
 *   delete:
 *     tags: [Categories]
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
router.delete('/:id', categoryController.deleteCategory);

module.exports = router;
