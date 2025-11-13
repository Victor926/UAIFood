// server.js

const express = require('express');
const app = express();
const PORT = 3000;

// Módulos de Documentação Swagger
const swaggerUi = require('swagger-ui-express');
// Certifique-se de que o caminho está correto
const swaggerDocs = require('./src/configs/swaggerConfig'); 

// 1. Configuração do Middleware
// Permite que o Express parseie requisições JSON (essencial para o POST/PUT)
app.use(express.json());

// Se você precisar de CORS (Cross-Origin Resource Sharing) para testar com um frontend
// const cors = require('cors');
// app.use(cors());


// 2. Importação das Rotas da API
// Certifique-se de que todos os caminhos estão corretos
const categoryRoutes = require('./src/routes/categories');
const userRoutes = require('./src/routes/users');
const addressRoutes = require('./src/routes/addresses');
const itemRoutes = require('./src/routes/items');
const orderRoutes = require('./src/routes/orders');


// 3. Montagem das Rotas
app.use('/categories', categoryRoutes);
app.use('/users', userRoutes);
app.use('/addresses', addressRoutes);
app.use('/items', itemRoutes);
app.use('/orders', orderRoutes);


// 4. Configuração da Rota de Documentação Swagger
// A documentação estará disponível em http://localhost:3000/api-docs
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));


// 5. Rota de Teste (Health Check)
app.get('/', (req, res) => {
    res.send('UAIFood API está rodando! Acesse /api-docs para a documentação.');
});


// 6. Início do Servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
    console.log(`Documentação do Swagger em http://localhost:${PORT}/api-docs`);
});