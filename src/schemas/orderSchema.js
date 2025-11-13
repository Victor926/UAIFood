// src/schemas/orderSchema.js
const { z } = require('zod');

// 1. Definição das Enumerações (devem bater com o schema.prisma)
const PaymentMethodEnum = z.enum(['CASH', 'DEBIT', 'CREDIT', 'PIX'], {
    errorMap: () => ({ message: "O método de pagamento deve ser CASH, DEBIT, CREDIT ou PIX." })
});

// 2. Schema para CADA ITEM dentro do Pedido (OrderItem)
const OrderItemSchema = z.object({
    itemId: z.number().int().positive('O itemId deve ser um número inteiro positivo.'),
    quantity: z.number().int().positive('A quantidade deve ser um número inteiro positivo.'),
    list_item: z.string().optional(), // Campo opcional do seu diagrama
});

// 3. Schema principal para CRIAÇÃO/ATUALIZAÇÃO da Order
const OrderSchema = z.object({
    // Chave Estrangeira do Usuário
    userClientId: z.number().int().positive('O userClientId deve ser um número inteiro positivo.'),
    
    // Enumeração
    paymentMethod: PaymentMethodEnum,

    // Status: Deixamos como string simples por ser campo de texto, mas poderia ser outra ENUM
    status: z.string().min(3, 'O status é obrigatório.'),
    
    // Lista de Itens (apenas obrigatória no POST)
    items: z.array(OrderItemSchema)
             .min(1, 'O pedido deve conter pelo menos um item.')
             .optional(), // Deixamos opcional aqui para reutilizar no OrderUpdateSchema
});

// 4. Schema para ATUALIZAÇÃO (PUT)
// Permite atualizar campos simples, mas não exige a lista de 'items'
const OrderUpdateSchema = OrderSchema.partial().extend({
    // Na atualização, a lista de items é removida para não sobrescrever acidentalmente
    items: z.never().optional(), 
});

module.exports = {
    OrderSchema,
    OrderUpdateSchema,
    PaymentMethodEnum
};