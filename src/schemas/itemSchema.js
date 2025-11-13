// src/schemas/itemSchema.js
const { z } = require('zod');

// 1. Schema principal para CRIAÇÃO (POST)
const ItemSchema = z.object({
    description: z.string({
        required_error: "A descrição do item é obrigatória."
    })
    .min(5, 'A descrição deve ter pelo menos 5 caracteres.')
    .max(255, 'A descrição não pode ter mais de 255 caracteres.'),

    unitPrice: z.number({
        required_error: "O preço unitário é obrigatório."
    })
    .refine(val => val > 0, { // Refine: Customiza a validação
        message: 'O preço deve ser um valor positivo.'
    }),
    
    // A chave estrangeira deve ser um número inteiro positivo
    categoryId: z.number().int().positive('O categoryId deve ser um número inteiro positivo.'),
});

// 2. Schema para ATUALIZAÇÃO (PUT): Permite que qualquer campo seja opcional
const ItemUpdateSchema = ItemSchema.partial(); 

module.exports = {
    ItemSchema,
    ItemUpdateSchema,
};