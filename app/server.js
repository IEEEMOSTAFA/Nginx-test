const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send(`
    <h1>Hello World from Node.js!</h1>
    <p>Request came from: <strong>${req.ip}</strong></p>
    <p>Server time: ${new Date().toISOString()}</p>
  `);
});

app.listen(PORT, () => {
  console.log(`App running on port ${PORT}`);
});