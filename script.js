let expressao = "";

function atualizarDisplay() {
    document.getElementById('display').value = expressao;
}

function adicionarNumero(valor) {
    if (valor === 'C') {
        limparDisplay();
        return;
    }
    expressao += valor;
    atualizarDisplay();
}

function adicionarLogica(operador) {
    if (expressao === '') return;

    const ultimoCaractere = expressao.slice(-1);
    if (['+', '*', '-', '/'].includes(ultimoCaractere)) {
        expressao = expressao.slice(0, -1) + operador;
    } else {
        expressao += operador;
    }

    atualizarDisplay();
}

function calcularResultado() {
    if (expressao === '') return;

    try {
        const resultado = eval(expressao);
        
        if (!isFinite(resultado)) {
            expressao = 'Erro';
        } else {
            expressao = String(resultado);
        }
    } catch (error) {
        expressao = 'Erro';
    }

    atualizarDisplay();
}

function limparDisplay() {
    expressao = '';
    atualizarDisplay();
}