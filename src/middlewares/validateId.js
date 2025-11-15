// src/middlewares/validateId.js

/**
 * Middleware para validar se o ID na URL é um número inteiro positivo.
 */
const validateId = (req, res, next) => {
    const id = parseInt(req.params.id);
    if (isNaN(id) || id <= 0) {
        return res.status(400).json({ 
            error: 'ID deve ser um número inteiro positivo.' 
        });
    }
    // Adiciona o ID convertido ao request para uso nos controllers
    req.params.id = id;
    next();
};

module.exports = validateId;