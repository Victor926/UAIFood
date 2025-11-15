// src/routes/orders.js

const express = require('express');
const router = express.Router();
const validate = require('../middlewares/validate').validate;
const validateId = require('../middlewares/validateId');
const orderController = require('../controllers/orderController');
const { OrderSchema, OrderUpdateSchema } = require('../schemas/orderSchema');

/**
 * @swagger
 * tags:
 *   name: Orders
 *   description: Gerenciamento de pedidos e seus itens.
 */

// 1. POST /orders - CRIAR
/**
 * @swagger
 * /orders:
 *   post:
 *     tags: [Orders]
 *     summary: Cria um novo pedido com lista de itens.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [userClientId, paymentMethod, status, items]
 *             properties:
 *               userClientId:
 *                 type: integer
 *                 example: 1
 *               paymentMethod:
 *                 $ref: '#/components/schemas/PaymentMethod'
 *               status:
 *                 type: string
 *                 example: PENDING
 *               items:
 *                 type: array
 *                 items:
 *                   $ref: '#/components/schemas/OrderItem'
 *     responses:
 *       201:
 *         description: Pedido criado com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Order'
 *       400:
 *         description: Dados inválidos (Zod) ou campos ausentes.
 *       404:
 *         description: Usuário, Item ou Método de Pagamento inválido.
 */
router.post('/', validate(OrderSchema), orderController.createOrder);

// 2. GET /orders - LISTAR TODOS
/**
 * @swagger
 * /orders:
 *   get:
 *     tags: [Orders]
 *     summary: Lista todos os pedidos.
 *     responses:
 *       200:
 *         description: Lista de pedidos retornada com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Order'
 *       500:
 *         description: Erro interno do servidor.
 */
router.get('/', orderController.listOrders);

// 3. GET /orders/{id} - BUSCAR POR ID
/**
 * @swagger
 * /orders/{id}:
 *   get:
 *     tags: [Orders]
 *     summary: Busca um pedido específico pelo ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do pedido a ser buscado.
 *     responses:
 *       200:
 *         description: Dados do pedido retornados.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Order'
 *       400:
 *         description: ID inválido.
 *       404:
 *         description: Pedido não encontrado.
 */
router.get('/:id', validateId, orderController.getOrderById);

// 4. PUT /orders/{id} - ATUALIZAR STATUS/PAGAMENTO
/**
 * @swagger
 * /orders/{id}:
 *   put:
 *     tags: [Orders]
 *     summary: Atualiza o status ou método de pagamento do pedido.
 *     description: Esta rota permite a atualização de campos simples. Para modificar itens, o pedido deve ser refeito ou ter rotas específicas de OrderItem.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do pedido a ser atualizado.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 example: DELIVERED
 *               paymentMethod:
 *                 $ref: '#/components/schemas/PaymentMethod'
 *     responses:
 *       200:
 *         description: Pedido atualizado com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Order'
 *       400:
 *         description: Dados inválidos (Zod) ou ID inválido.
 *       404:
 *         description: Pedido não encontrado.
 */
router.put('/:id', validateId, validate(OrderUpdateSchema), orderController.updateOrder);

// 5. DELETE /orders/{id} - DELETAR
/**
 * @swagger
 * /orders/{id}:
 *   delete:
 *     tags: [Orders]
 *     summary: Exclui um pedido pelo ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID do pedido a ser excluído.
 *     responses:
 *       200:
 *         description: Pedido excluído com sucesso.
 *       400:
 *         description: ID inválido.
 *       404:
 *         description: Pedido não encontrado.
 */
router.delete('/:id', validateId, orderController.deleteOrder);

module.exports = router;