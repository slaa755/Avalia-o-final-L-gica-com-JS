const botao = document.querySelector('button')

botao.onclick = function() {
  const valorInput = Number(document.getElementById('venda').value)
  const pagamento = document.getElementById('pagamento').value

  if (valorInput > 0 && pagamento !== '') {
    let valorFinal = valorInput

    if (pagamento === 'avista') {
      valorFinal = valorFinal * 0.95
    }

    document.getElementById('resultado_venda').textContent = 'R$ ' + valorFinal.toFixed(2)

    let confirma = confirm('O valor final é R$ ' + valorFinal.toFixed(2) + '. Confirma a venda?')

    if (confirma) {
      alert('Venda realizada com sucesso!')
    } else {
      alert('Venda cancelada')
    }
  } else {
    alert('Por favor, preencha o valor da venda e escolha a forma de pagamento')
  }
}