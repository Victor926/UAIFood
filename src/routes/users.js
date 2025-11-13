// src/routes/users.js

const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { UserSchema, UserUpdateSchema } = require('../schemas/userSchema');

// Middleware de Validação Reutilizável
const validate = (schema) => (req, res, next) => {
  try {
    schema.parse(req.body);
    next();
  } catch (error) {
    return res.status(400).json({
      error: 'Dados de usuário inválidos.',
      details: error.errors
    });
  }
};

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: Gerenciamento de usuários (clientes e administradores).
 */

// 1. POST /users - CRIAR
/**
 * @swagger
 * /users:
 *   post:
 *     tags: [Users]
 *     summary: Cria um novo usuário.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/User'
 *     responses:
 *       201:
 *         description: Usuário criado com sucesso. A senha é omitida no retorno.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       400:
 *         description: Dados inválidos (Zod: e-mail inválido, senha curta, campos ausentes).
 *       409:
 *         description: Conflito. E-mail já está em uso (violação de UNIQUE).
 */
router.post('/', validate(UserSchema), userController.createUser);


// 2. GET /users - LISTAR TODOS
/**
 * @swagger
 * /users:
 *   get:
 *     tags: [Users]
 *     summary: Lista todos os usuários do sistema.
 *     description: Retorna todos os usuários, omitindo a senha por segurança.
 *     responses:
 *       200:
 *         description: Lista de usuários retornada com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/User'
 *       500:
 *         description: Erro interno do servidor.
 */
router.get('/', userController.listUsers);


// 3. GET /users/:id - BUSCAR POR ID
/**
 * @swagger
 * /users/{id}:
 *   get:
 *     tags: [Users]
 *     summary: Busca um usuário específico pelo ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do usuário a ser buscado.
 *     responses:
 *       200:
 *         description: Dados do usuário retornados.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       400:
 *         description: ID inválido.
 *       404:
 *         description: Usuário não encontrado.
 */
router.get('/:id', userController.getUserById);


// 4. PUT /users/:id - ATUALIZAR
/**
 * @swagger
 * /users/{id}:
 *   put:
 *     tags: [Users]
 *     summary: Atualiza um usuário existente.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do usuário a ser atualizado.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/User'
 *     responses:
 *       200:
 *         description: Usuário atualizado com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       400:
 *         description: Dados inválidos (Zod) ou ID inválido.
 *       404:
 *         description: Usuário não encontrado.
 *       409:
 *         description: E-mail já está em uso por outro usuário.
 */
router.put('/:id', validate(UserUpdateSchema), userController.updateUser);


// 5. DELETE /users/:id - DELETAR
/**
 * @swagger
 * /users/{id}:
 *   delete:
 *     tags: [Users]
 *     summary: Exclui um usuário pelo ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do usuário a ser excluído.
 *     responses:
 *       200:
 *         description: Usuário excluído com sucesso.
 *       400:
 *         description: ID inválido.
 *       404:
 *         description: Usuário não encontrado.
 */
router.delete('/:id', userController.deleteUser);

module.exports = router;
