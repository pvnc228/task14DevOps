const express = require('express');
const app = express();
const port = 3000;

function add(a, b) { return a + b; } // Функция для тестов

app.get('/', (req, res) => res.send('<h1 style="color: blue;">Hello, Jenkins!</h1>'));
app.get('/sum', (req, res) => res.send(`Sum: ${add(2, 3)}`));

app.listen(port, () => console.log(`App running at http://localhost:${port}`));
module.exports = { add };