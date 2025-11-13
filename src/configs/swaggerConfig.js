// src/configs/swaggerConfig.js
const swaggerJSDoc = require('swagger-jsdoc');

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'UAIFood API - Documentação',
      version: '1.0.0',
      description: 'API RESTful completa para o sistema de delivery UAIFood. Implementada com Node.js, Express, Prisma e Zod.',
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Servidor de Desenvolvimento Local',
      },
    ],
    components: {
      // 1. Schemas Reutilizáveis (Modelos de Dados)
      schemas: {
        // --- ENUMERAÇÕES ---
        UserType: {
          type: 'string',
          enum: ['CLIENT', 'ADMIN'],
          description: 'Tipo de permissão do usuário.'
        },
        PaymentMethod: {
          type: 'string',
          enum: ['CASH', 'DEBIT', 'CREDIT', 'PIX'],
          description: 'Método de pagamento do pedido.'
        },

        // --- ENTIDADES BASE ---
        Category: {
          type: 'object',
          required: ['description'],
          properties: {
            id: { type: 'integer', readOnly: true },
            description: { type: 'string', example: 'Pizzas Salgadas' },
            createdAt: { type: 'string', format: 'date-time', readOnly: true },
            updatedAt: { type: 'string', format: 'date-time', readOnly: true },
          },
        },
        
        Address: {
          type: 'object',
          required: ['street', 'city', 'userId'],
          properties: {
            id: { type: 'integer', readOnly: true },
            street: { type: 'string', example: 'Rua das Flores' },
            number: { type: 'string', example: '123' },
            district: { type: 'string', example: 'Jardim América' },
            city: { type: 'string', example: 'Uberaba' },
            state: { type: 'string', example: 'MG' },
            zipCode: { type: 'string', example: '38000000' },
            userId: { type: 'integer', description: 'ID do usuário proprietário deste endereço.' },
            createdAt: { type: 'string', format: 'date-time', readOnly: true },
            updatedAt: { type: 'string', format: 'date-time', readOnly: true },
          },
        },
        
        Item: {
          type: 'object',
          required: ['description', 'unitPrice', 'categoryId'],
          properties: {
            id: { type: 'integer', readOnly: true },
            description: { type: 'string', example: 'Pizza Calabresa Média' },
            unitPrice: { type: 'number', format: 'float', example: 45.99 },
            categoryId: { type: 'integer', description: 'ID da categoria a que pertence.' },
            createdAt: { type: 'string', format: 'date-time', readOnly: true },
            updatedAt: { type: 'string', format: 'date-time', readOnly: true },
          },
        },

        User: {
          type: 'object',
          required: ['name', 'email', 'password'],
          properties: {
            id: { type: 'integer', readOnly: true },
            name: { type: 'string', example: 'Joana Silva' },
            email: { type: 'string', format: 'email', example: 'joana@email.com' },
            password: { type: 'string', writeOnly: true, description: 'Senha (apenas escrita, não é retornada).', example: 'senhaSegura123' },
            phone: { type: 'string', nullable: true, example: '34999998888' },
            userType: { $ref: '#/components/schemas/UserType', default: 'CLIENT' },
            createdAt: { type: 'string', format: 'date-time', readOnly: true },
            updatedAt: { type: 'string', format: 'date-time', readOnly: true },
          },
        },
        
        // --- SCHEMAS DE RELAÇÃO ---
        OrderItem: {
          type: 'object',
          required: ['itemId', 'quantity'],
          properties: {
            itemId: { type: 'integer' },
            quantity: { type: 'integer' },
            list_item: { type: 'string', nullable: true },
          },
        },
        
        Order: {
          type: 'object',
          required: ['userClientId', 'paymentMethod', 'status', 'items'],
          properties: {
            id: { type: 'integer', readOnly: true },
            userClientId: { type: 'integer', description: 'ID do cliente que fez o pedido.' },
            paymentMethod: { $ref: '#/components/schemas/PaymentMethod' },
            status: { type: 'string', example: 'PENDING' },
            
            // Itens do pedido (array da relação N:N)
            items: { 
                type: 'array', 
                description: 'Lista de itens a serem incluídos no pedido.',
                items: { $ref: '#/components/schemas/OrderItem' }
            },
            
            createdAt: { type: 'string', format: 'date-time', readOnly: true },
            updatedAt: { type: 'string', format: 'date-time', readOnly: true },
          },
        },
      },
    },
  },
  // Define onde o Swagger deve buscar os comentários JSDoc
  apis: ['./src/routes/*.js'], 
};

const swaggerDocs = swaggerJSDoc(swaggerOptions);
module.exports = swaggerDocs;