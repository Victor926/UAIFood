// src/middlewares/validate.js

/**
 * Middleware genérico para validação usando Zod.
 */
const validate = (schema) => (req, res, next) => {
    try {
        // Converte tipos antes da validação
        if (req.body) {
            // Converte strings para números onde apropriado
            const numericFields = ['userId', 'categoryId', 'userClientId', 'itemId', 'quantity', 'unitPrice', 'id'];
            
            for (const field of numericFields) {
                if (req.body[field] && typeof req.body[field] === 'string') {
                    if (field === 'unitPrice') {
                        req.body[field] = parseFloat(req.body[field]);
                    } else {
                        req.body[field] = parseInt(req.body[field]);
                    }
                }
            }

            // Converte para uppercase onde apropriado
            const uppercaseFields = ['userType', 'paymentMethod', 'status', 'state'];
            for (const field of uppercaseFields) {
                if (req.body[field] && typeof req.body[field] === 'string') {
                    req.body[field] = req.body[field].toUpperCase();
                }
            }
        }

        // Valida com Zod
        schema.parse(req.body);
        next();
    } catch (error) {
        return res.status(400).json({
            error: 'Dados de entrada inválidos.',
            details: error.errors || [{ message: 'Erro de validação desconhecido.' }]
        });
    }
};

module.exports = { validate };