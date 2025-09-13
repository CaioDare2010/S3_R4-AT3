const express = require('express'); 
const app = express (); 

const PORT = 3000;

app.get("/adicao/:numUm/:numDois", (req, res)=>{
        const {numUm, numDois} = req.params
        const a = parseFloat(numUm)
        const b = parseFloat(numDois)

        if (isNaN(a) || isNaN(b)){
            return res.status(400).send("Parâmentros inválidos");
    } 
    const soma = a + b;
    return res.status(200) .send(`A soma de ${a} + ${b} = ${soma}`)
});

app.get("/subtracao/:numUm/:numDois", (req, res)=>{
    const {numUm, numDois} = req.params
    const a = parseFloat(numUm)
    const b = parseFloat(numDois)
    if (isNaN(a) || isNaN(b)){
        return res.status(400).send("Parâmentros inválidos");
    }
    const subtracao = a - b;
    return res.status(200) .send(`A subtração de ${a} - ${b} = ${subtracao}`)
});

app.get("/divisao/:numUm/:numDois", (req, res)=>{
    const {numUm, numDois} = req.params
    const a = parseFloat(numUm)
    const b = parseFloat(numDois)
    if (isNaN(a) || isNaN(b)){
        return res.status(400).send("Parâmentros inválidos")
    }
    const divisao = a / b;
    return res.status(200) .send(`A divisão de ${a} / ${b} = ${divisao}`)
});

app.get("/multiplicacao/:numUm/:numDois", (req, res)=>{
    const {numUm, numDois} = req.params
    const a = parseFloat(numUm)
    const b = parseFloat(numDois)
    if (isNaN(a) || isNaN(b)){
        return res.status(400) .send("Parâmentros inválidos")
    }
    const multiplicacao = a * b;
    return res.status(200) .send(`A multiplicação de ${a} X ${b} = ${multiplicacao}`)
})



app.listen(PORT, ()=>{
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
