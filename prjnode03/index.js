// npm init -y
// npm i -s express body-parser
// npm i --save-dev nodemon



const express = require("express")
const app = express()

const myAPI = require('./myAPI')

const bodyParser = require('body-parser')


app.use(bodyParser.text())
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({urlencoded:true}))


app.use(myAPI())


app.get('/areaUsuario', (req, res, next) => {
    let msg

    console.log('\nÁrea do Usuário\n')
    console.log('Área do: ' + req.query.nome)

    msg = '<h1>Área do Usuário</h1>'
    msg += 'Área de: ' + req.query.nome
    res.send(msg)
})

app.post('/areaUsuario/:cpf/:funcao', (req, res, next) => {
    console.log('\nÁrea do Usuário\n')
//    console.log(`CPF do Usuário: ${req.params.cpf}\n`)
//    console.log(`Função do Usuário: ${req.params.funcao}\n`)

    console.log(req.body.nome + ' ' + req.body.sobrenome + '\n')
//    console.log(req.body.filhos.filho1 + '\n')
//    console.log(req.body.filhos.filho2)


//    let dep = req.body.dependentes

//    console.log(dep[0])

//    for(d in dep){
//        console.log(dep[d])
//    }


//    res.send(`CPF do Usuário: ${req.params.cpf} e função ${req.params.funcao}`)

    
    res.send(`Nome: ${req.body.nome} Sobrenome: ${req.body.sobrenome}`)

})

app.get('/areaUsuario/:id', (req, res, next) => {
    console.log('\nÁrea do Usuário\n')
    console.log('Área: ' + req.params.id)

    res.send(`\nId do Usuário ${req.params.id}\n`)
})

app.listen(3000, () => {
    console.log('Servidor executando ...')
})