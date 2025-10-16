const clientes = require('../data/clientes');

const getClientes = (req, res) => {
  res.json(clientes);
};

const addCliente = (req, res) => {
  const cliente = { id: Date.now(), ...req.body };
  clientes.push(cliente);
  res.status(201).json(cliente);
};

module.exports = { getClientes, addCliente };
