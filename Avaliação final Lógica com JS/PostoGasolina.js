const botao = document.querySelector('button')

botao.onclick = function() {
  const distancia = Number(document.getElementById('distancia').value)
  const consumo = Number(document.getElementById('consumo').value)
  const preco = Number(document.getElementById('preco').value)
  const passageiros = Number(document.getElementById('passageiros').value)

  if (distancia > 0 && consumo > 0 && preco > 0 && passageiros > 0) {
    const litros = distancia / consumo
    const custoTotal = litros * preco
    const custoPorPessoa = custoTotal / passageiros

    document.getElementById('resultado_gasolina_litros').textContent = litros.toFixed(2)
    document.getElementById('resultado_custo').textContent = 'R$ ' + custoTotal.toFixed(2)
    document.getElementById('resultado_custo_pessoa').textContent = 'R$ ' + custoPorPessoa.toFixed(2)
  } else {
    alert('Por favor, preencha todos os campos com valores maiores que zero')
  }
}