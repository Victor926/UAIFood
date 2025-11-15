// src/app.js

const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerDocs = require('./configs/swaggerConfig');

// Importar rotas
const addressesRoutes = require('./routes/addresses');
const categoriesRoutes = require('./routes/categories');
const itemsRoutes = require('./routes/items');
const ordersRoutes = require('./routes/orders');
const usersRoutes = require('./routes/users');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Swagger Documentation - CONFIGURAÇÃO CORRIGIDA
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs, {
  explorer: true,
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'UAIFood API Documentation',
  swaggerOptions: {
    persistAuthorization: true,
    displayRequestDuration: true,
  }
}));

// Log middleware para debug
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Routes
app.use('/addresses', addressesRoutes);
app.use('/categories', categoriesRoutes);
app.use('/items', itemsRoutes);
app.use('/orders', ordersRoutes);
app.use('/users', usersRoutes);

// Rota de health check
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'OK', 
    message: 'UAIFood API está funcionando!',
    timestamp: new Date().toISOString()
  });
});

// Rota raiz redireciona para Swagger
app.get('/', (req, res) => {
  res.redirect('/api-docs');
});

// Middleware de erro 404
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Rota não encontrada' });
});

// Middleware de tratamento de erros
app.use((error, req, res, next) => {
  console.error('❌ Erro no servidor:', error);
  res.status(500).json({ 
    error: 'Erro interno do servidor',
    details: process.env.NODE_ENV === 'development' ? error.message : undefined
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`\n🚀 Servidor UAIFood rodando na porta ${PORT}`);
  console.log(`📚 Swagger: http://localhost:${PORT}/api-docs`);
  console.log(`❤️  Health: http://localhost:${PORT}/health`);
  console.log(`🏠 Home: http://localhost:${PORT}/\n`);
});

module.exports = app;