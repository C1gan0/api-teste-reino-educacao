const express = require('express');
const router = express.Router();
const { getClientes, addCliente } = require('../controllers/clientes.controller');

router.get('/clientes', getClientes);
router.post('/clientes', addCliente);

module.exports = router;
