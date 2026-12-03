const express = require('express');
const app = express();

const PUERTO = process.env.PORT || 3000;
const alumno = process.env.NOMBRE_ALUMNO || 'Rafael Sánchez';

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Calculadora web</title>
    </head>
    <body style="font-family: Arial; text-align: center; padding: 30px;">
      <h1>Mi calculadora web</h1>
      <h2>Alumno: ${alumno}</h2>
      <form action="/sumar" method="get">
        <input type="number" name="a" placeholder="Primer número" required>
        <input type="number" name="b" placeholder="Segundo número" required>
        <button type="submit">Sumar</button>
      </form>
      <p>Aplicación dinámica publicada con Node.js.</p>
    </body>
    </html>
  `);
});

app.get('/sumar', (req, res) => {
  const a = Number(req.query.a);
  const b = Number(req.query.b);

  if (req.query.a === undefined || req.query.b === undefined ||
      !Number.isFinite(a) || !Number.isFinite(b)) {
    return res.status(400).send('Ingresa dos numeros validos.');
  }

  res.send(`<h1>Resultado: ${a + b}</h1><a href="/">Volver</a>`);
});

app.get('/salud', (req, res) => {
  res.json({ estado: 'ok', mensaje: 'Servidor activo' });
});

app.listen(PUERTO, () => {
  console.log(`Servidor escuchando en el puerto ${PUERTO}`);
});