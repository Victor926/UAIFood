// src/schemas/categorySchema.js
const { z } = require('zod');

// 1. Schema para Criação/Atualização de Categoria
const CategorySchema = z.object({
    description: z.string({
        required_error: "A descrição é obrigatória.",
        invalid_type_error: "A descrição deve ser uma string."
    })
    .min(3, 'A descrição deve ter pelo menos 3 caracteres.')
    .max(100, 'A descrição não pode ter mais de 100 caracteres.'),
});

// 2. Schema para Atualização (permite que o campo seja opcional no PUT)
const CategoryUpdateSchema = CategorySchema.partial();

module.exports = {
    CategorySchema,
    CategoryUpdateSchema
};