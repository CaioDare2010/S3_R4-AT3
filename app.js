const express = require('express');
const app = express();
const PORT = 8080;
//Rota / Calculadora
app.get("/calculadora", (req, res) => {
    const { operacao, numUm, numDois } = req.query;
    //converter para números
    const number1 = parseFloat(numUm);
    const number2 = parseFloat(numDois);
    if (isNaN(number1) || isNaN(number2)) {
        return res.status(400).send("Parâmetros numUm e numDois devem ser numeros.");
    }
    let resultado;
    switch (operacao) {
        case "soma":
            resultado = number1 + number2;
            break;
        case "subtracao":
            resultado = number1 - number2;
            break;
        case "multiplicacao":
            resultado = number1 * number2;
            break;
        case "divisao":
            if (number2 === 0) {
                return res.status(400).send("Divisão por zero não é permitida.");
            }
            resultado = number1 / number2;
            break;
        default:
            return res.status(400).send("Operação inválida. Use soma, subtracao, multiplicacao ou divisao.");
    }
    res.send(`O resultado da ${operacao} entre ${number1} e ${number2} é ${resultado}.`);
});

//Servidor
app.listen(PORT, () => {
    console.log(`Servidor sendo executado na porta http://localhost:${PORT}`);
});