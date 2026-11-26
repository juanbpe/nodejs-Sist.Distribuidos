const bcrypt = require('bcrypt-nodejs')
const jwt = require('jwt-simple')
const { authSecret } = require('../.env')
//const bodyParser = require('body-parser')

//const moment = require('moment')

const ENTIDADE = "Usuário"
const MSGSUCESSO = " realizado/a com SUCESSO!"
const MSGINSUCESSO = " NÃO encontrado."


module.exports = app => {
    const obterHash = (senha, callback) => {
        bcrypt.genSalt(10, (err, salt) => {
            bcrypt.hash(senha, salt, null, (err, hash) => callback(hash))
        })
    }

    const signup = (req, res) => {
        const ACAO = "Cadastro"
        console.log('signup')

       


    }

    const signin = async (req, res) => {
        const ACAO = "Autenticação"
        console.log('signin')

        if (!req.body.email || !req.body.senha) {
            return res.status(400).json(
                {
                    "msg": "",
                    "msg_erro": "Dados incompletos",
                    "num_erro": 1
                }
            )
        }

        // Await permite que a próxima instrução só seja
        // executada depois do término da atual
        /*const user = await app.db('usuarios')
            .where({ email: req.body.email })
            .first()*/
        /*let user = JSON.parse({
            "idusuario": "1",
            "email" : "email@gmail.com",
            "senha" : "senha"
        })*/

        let senhaBD = "senha"

        obterHash(senhaBD, hash => {
            console.log("Hash: " + hash)

            let user = {
                "idusuario": "1",
                "email": "email@gmail.com",
                "senha": hash
            }
            if (user) {
                bcrypt.compare(req.body.senha, user.senha,
                    (err, isMatch) => {
                        if (err || !isMatch) {
                            return res.json(
                                {
                                    "msg": "",
                                    "msg_erro": "Login ou senha incorretos!",
                                    "num_erro": 1
                                }
                            )
                        }

                        const payload = { idusuario: user.idusuario }
                        res.json(
                            {
                                "msg": ACAO + " do " + ENTIDADE + " realizado/a com SUCESSO!",
                                "msg_erro": "",
                                "num_erro": 0,
                                "res":
                                {
                                    idusuario: user.idusuario,
                                    nome: user.nome,
                                    email: user.email,
                                    token: jwt.encode(payload, authSecret)
                                }
                            }

                        )
                    })
            } else {
                res.status(400).json(
                    {
                        "msg": "",
                        "msg_erro": "Login ou senha incorretos!",
                        "num_erro": 1
                    }
                )
            }
        })


    }

    return { signin, signup }
}