let clientes = [
  { id: 1, nome: 'João Silva', email: 'joao@email.com', cartao: 'Gold', saldo_milhas: 15000, destino_desejado: 'Paris' },
  { id: 2, nome: 'Maria Souza', email: 'maria@email.com', cartao: 'Platinum', saldo_milhas: 25000, destino_desejado: 'Nova York' }
];

const getClientes = (req, res) => {
  res.json(clientes);
};

const addCliente = (req, res) => {
  const novoCliente = req.body;
  novoCliente.id = clientes.length + 1;
  clientes.push(novoCliente);
  res.status(201).json(novoCliente);
};

const getClienteById = (req, res) => {
  const cliente = clientes.find(c => c.id == req.params.id);
  if (!cliente) return res.status(404).json({ error: 'Cliente não encontrado' });
  res.json(cliente);
};

module.exports = { getClientes, addCliente, getClienteById };
