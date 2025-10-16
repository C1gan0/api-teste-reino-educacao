const express = require('express');
const app = express();

app.use(express.json());

const clientesRoutes = require('./routes/clientes.routes');

app.use('/', clientesRoutes);

module.exports = app;