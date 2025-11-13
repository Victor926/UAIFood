// src/schemas/addressSchema.js
const { z } = require('zod');

// 1. Schema principal para CRIAÇÃO (POST)
const AddressSchema = z.object({
    street: z.string().min(3, 'A rua deve ter pelo menos 3 caracteres.'),
    number: z.string().min(1, 'O número é obrigatório.'),
    district: z.string().min(3, 'O bairro é obrigatório.'),
    city: z.string().min(3, 'A cidade é obrigatória.'),
    state: z.string().length(2, 'O estado deve ter 2 caracteres (UF).'),
    zipCode: z.string().regex(/^\d{8}$/, 'O CEP deve ter 8 dígitos.'),
    
    // A chave estrangeira deve ser um número inteiro positivo
    userId: z.number().int().positive('O userId deve ser um número inteiro positivo.'),
});

// 2. Schema para ATUALIZAÇÃO (PUT): Permite que a maioria dos campos sejam opcionais
const AddressUpdateSchema = AddressSchema.partial(); 


module.exports = {
    AddressSchema,
    AddressUpdateSchema,
};