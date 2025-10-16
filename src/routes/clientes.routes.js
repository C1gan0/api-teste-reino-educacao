const express = require('express');
const router = express.Router();
const { getClientes, addCliente, getClienteById } = require('../controllers/clientes.controller');

router.get('/clientes', getClientes);

router.get('/clientes/:id', getClienteById);

router.post('/clientes', addCliente);

module.exports = router;