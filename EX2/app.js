const express = require('express'); 
const app = express (); 

const PORT = 3000;

app.get ("adicao/subtracao/divisao/multiplicacao/numUm/numDois", (req, res)=>{
    const {numUm, numDois} = req.params
    const a = parseFloat(numUm)
    const b = parseFloat(numDois)
    if (isNaN(a) || isNaN(b)){
        return res.status(400).send("Parâmentros inválidos")
    }
    //adição
     const adicao = a + b;
    return res.status(200) .send(`A divisão de ${a} + ${b} = ${adicao}`)
    //subtração
     const subtracao = a - b;
    return res.status(200) .send(`A divisão de ${a} - ${b} = ${subtracao}`)
    //divisão
     const divisao = a / b;
    return res.status(200) .send(`A divisão de ${a} / ${b} = ${divisao}`)
    //multiplicação
     const multiplicacao = a * b;
    return res.status(200) .send(`A divisão de ${a} X ${b} = ${multiplicacao}`)

})


app.listen(PORT, ()=>{
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});