// src/schemas/userSchema.js
const { z } = require('zod');

// 1. Definição da Enumeração de Tipo de Usuário (deve bater com o schema.prisma)
const UserTypeEnum = z.enum(['CLIENT', 'ADMIN'], {
    errorMap: () => ({ message: "O tipo de usuário deve ser 'CLIENT' ou 'ADMIN'." })
});

// 2. Schema principal para CRIAÇÃO (POST)
const UserSchema = z.object({
    name: z.string({
        required_error: "O nome é obrigatório."
    })
    .min(3, 'O nome deve ter pelo menos 3 caracteres.')
    .max(100, 'O nome não pode ter mais de 100 caracteres.'),

    email: z.string({
        required_error: "O e-mail é obrigatório."
    })
    .email('Formato de e-mail inválido.'),

    password: z.string({
        required_error: "A senha é obrigatória."
    })
    .min(6, 'A senha deve ter pelo menos 6 caracteres.'),
    
    phone: z.string().optional().nullable(),
    
    // userType é opcional, mas se for enviado, deve ser válido. O Prisma aplicará 'CLIENT' como padrão se ausente.
    userType: UserTypeEnum.default('CLIENT').optional(), 
});

// 3. Schema para ATUALIZAÇÃO (PUT): Permite que qualquer campo seja opcional
const UserUpdateSchema = UserSchema.partial(); 


module.exports = {
    UserSchema,
    UserUpdateSchema,
    UserTypeEnum
};