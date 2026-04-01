function calcular() {
    const preco = parseFloat(document.getElementById('preco').value) || 0;
    const taxaPorcentagem = parseFloat(document.getElementById('taxa').value) || 0;
    const desconto = parseFloat(document.getElementById('desconto').value) || 0;

 
    const precoComDesconto = preco - desconto;

    const valorTaxa = precoComDesconto * (taxaPorcentagem / 100);

    const lucroFinal = precoComDesconto - valorTaxa;


    const lucroArrendondado = Math.ceil(lucroFinal);

    document.getElementById('out-taxa').innerText = "R$ " + valorTaxa.toFixed(2);
    document.getElementById('out-lucro').innerText = "R$ " + lucroArrendondado.toFixed(2);

  
    if (lucroArrendondado < 50) {
        document.getElementById('out-lucro').style.color = "red"; 
    } else {
        document.getElementById('out-lucro').style.color = "green"; 
    }

    // Mostra a seção
    document.getElementById('resultado').classList.remove('hidden');
}