/*const { createServer } = require('node:http');

const hostname = '127.0.0.1';
const port = 3000;

const server = createServer((req, res) => {
    res.statusCode = 200;
    console.log('It\'s Working!');
    res.setHeader('Content-Type', 'text/plain');
    res.end('Hello World');
});

server.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}/`);
});*/

// ----------------------------------------------------------------- //

const express = require('express')
const app = express()

/*app.use((req, res) => {
    res.status(200).send("Meu Servidor HTTP");
})*/

app.get('/', (req, res) => {
    var cod = "<h1>Meu Servidor HTTP</h1> <br>"
    cod += "<h2>Servidor Funcionando</h2>"
    res.status(200).send(cod);
})

app.get('/mainpage', (req, res) => {
    res.send('<h2>Está é minha HomePage</h2>')
})

app.listen(3000, () => {
    console.log('Servidor funcionando :D');
})