const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static('public'));

app.get('/',(req,res)=>{
    res.json({message: 'Bem vindo ao servidor! ' });
});

const produtos =[
    {id: 1, nome: 'uva verde', preco: 9.99, quantidade_estoque: 1000, nome_fornecedor: 'freed'},
    {id: 2, nome: 'banana nanica', preco: 10.00, quantidade_estoque: 110, nome_fornecedor: 'freed'},
    {id: 3, nome: 'caqui', preco: 5.00, quantidade_estoque: 100, nome_fornecedor: 'freed'}
];

app.get('/produto', (req,res)=>{
    res.json(produtos); 
});


const PORT = process.env.PORT || 3000;
app.listen(PORT,()=>{
    console.log(`servidor rodando na porta http://localhost:${PORT}/`);
});



const cliente= [
    {id: 120, nome: 'joseph andrews', telefone: 1998765332, cpf: 134567829},
    {id: 130, nome: 'Rogerio ceni', telefone: 199879879, cpf: 98769876988},
    {id: 987, nome: 'jesus cristo', telefone: 199080808, cpf: 0765652781},

];