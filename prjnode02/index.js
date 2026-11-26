const express = require('express');
const app = express();
const port = 3000;

app.get('/teste', (req, res, next) => {
  //res.send('Hello World! - Good afternoon! - Ah Lula');
    console.log('GET de /teste')
    next()
});

app.post('/teste', (req, res, next) => {
  //res.send('Hello World! - Good afternoon! - Ah Lula');
    console.log('POST de /teste')
    next()
});

app.use('/teste', (req, res) => {
    var cod = "<h1>Meu Servidor HTTP</h1> <br>"
    cod += "<h2>Servidor Funcionando</h2>"
    res.status(200).send(cod);

    res.send('Hello World! - Good afternoon! - Ah Lula');
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});