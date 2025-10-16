const express = require('express');
const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('API de Gerenciamento de Milhas e Viagens - Reino Educação');
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
