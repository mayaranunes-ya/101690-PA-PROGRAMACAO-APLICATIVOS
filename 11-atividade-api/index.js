// IMPORTAÇÕES.
const express = require('express')
const cors = require('cors')
const { Sequelize, DataTypes } = require('sequelize')

// CONFIGURAÇÕES DE ACESSO AO BANCO DE DADOS.
const sequelize = new Sequelize('livros_vivos', 'root', '', {
    host: 'localhost',
    dialect: 'mysql'
})

// CARACTERÍSTICAS DA TABELA NO BANCO DE DADOS.
const livros = sequelize.define('livros', {
    titulo: { type: DataTypes.STRING, allowNull: false },
    autor: { type: DataTypes.STRING, allowNull: false },
    paginas: { type: DataTypes.STRING, allowNull: false },
    preco: { type: DataTypes.DECIMAL, allowNull: false }
})

// CONFIGURAÇÕES PARA RODAR A API.
const api = express()
api.use(cors())
api.use(express.json())
const port = 3007

// CADASTRAR UM NOVO CLIENTE.
api.post('/livros', async (req, res) => {
    try {
        // VIRÃO DO BRUNO.
        const { titulo, autor, paginas, preco } = req.body

        // SALVANDO NA TABELA DO BANCO DE DADOS.
        await livros.create({ titulo, autor, paginas, preco})

        // RESPOSTA DA API.
        res.status(201).json({ mensagem: 'livro cadastrado com sucessso!' })
    } catch (erro) {
        res.status(400).json({ mensagem: 'Erro ao cadastrar livro.' })
    }
})

// CONSULTAR TODOS OS CLIENTES NO BANCO DE DADOS.
api.get('/livros', async (req, res) => {
    try {
        const todosOslivros = await livros.findAll()
        res.json(todosOslivros)
    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro ao buscar o livro.' })
    }
})

// INICIARNDO O SERVIDOR E CONECTANDO AO BANCO DE DADOS.
sequelize.sync().then(() => {
    api.listen(port, () => {
        console.log(`Servidor rodando em http://localhost:${port}`)
        console.log('Banco de dados conectado!')
    })
}).catch((erro) => {
    console.log('Erro ao conectar ao banco de dados...')
    console.log('Encontre o erro: abaixo: \n',erro)
})