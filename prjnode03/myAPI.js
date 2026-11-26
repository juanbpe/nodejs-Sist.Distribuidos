function auth(){

    return (req, res, next) => {
        console.log('\nAutenticando... !!!')
        
        if(req.body.nome === "Maria Lara"){
            console.log('Autenticado com suuuuuuuuuuuuuuuuucesso!')
            next()
        }
        else{
            res.send('Erro de autenticação!!!!')
        }
    }
}

module.exports = auth