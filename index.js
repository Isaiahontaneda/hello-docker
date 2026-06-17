const express = require('express');
const app = express();

app.get('/hello', (req, res) => {
  const name = req.query.name || 'Mundo';
  res.json({ message: `Hola ${name} desde Docker` });
});

app.listen(3000, () => {
  console.log('Servidor corriendo en puerto 3000');
});