const btnAcompanhamentos = document.querySelectorAll('button')[0]
const btnFinalizar = document.querySelectorAll('button')[1]
const selectSanduiche = document.getElementById('sanduiche')
const totalMark = document.getElementById('total')

let divAcompanhamentos = null

const acompanhamentos = [
  { nome: 'Maionese', preco: 2 },
  { nome: 'Carne', preco: 2 },
  { nome: 'Queijo', preco: 2 },
  { nome: 'Bacon', preco: 2 },
  { nome: 'Salada', preco: 2 }
]

const precosSanduiche = {
  frango: 10,
  carne: 15,
  atum: 21,
  ovo: 20
}

btnAcompanhamentos.onclick = function() {
  if (!divAcompanhamentos) {
    divAcompanhamentos = document.createElement('div')
    divAcompanhamentos.style.marginTop = '10px'
    acompanhamentos.forEach(function(acomp) {
      const label = document.createElement('label')
      label.style.display = 'block'

      const checkbox = document.createElement('input')
      checkbox.type = 'checkbox'
      checkbox.value = acomp.nome
      checkbox.className = 'acompanhamento'

      label.appendChild(checkbox)
      label.appendChild(document.createTextNode(' ' + acomp.nome + ' (R$2,00)'))

      divAcompanhamentos.appendChild(label)
    })
    selectSanduiche.parentNode.insertBefore(divAcompanhamentos, btnAcompanhamentos.nextSibling)
  } else {
    if (divAcompanhamentos.style.display === 'none' || divAcompanhamentos.style.display === '') {
      divAcompanhamentos.style.display = 'block'
    } else {
      divAcompanhamentos.style.display = 'none'
      const checkboxes = divAcompanhamentos.querySelectorAll('input[type=checkbox]')
      checkboxes.forEach(chk => chk.checked = false)
    }
  }
}

btnFinalizar.onclick = function() {
  const sanduicheSelecionado = selectSanduiche.value

  if (!sanduicheSelecionado) {
    alert('Por favor, selecione um sanduíche')
    return
  }

  const precoSanduiche = precosSanduiche[sanduicheSelecionado]

  let acompanhamentosSelecionados = []
  let countAcomp = 0

  if (divAcompanhamentos && divAcompanhamentos.style.display !== 'none') {
    const checkboxes = divAcompanhamentos.querySelectorAll('input[type=checkbox]')
    checkboxes.forEach(function(chk) {
      if (chk.checked) {
        countAcomp++
        acompanhamentosSelecionados.push(chk.value)
      }
    })
  }

  if (countAcomp > 5) {
    alert('Você pode selecionar no máximo 5 acompanhamentos')
    return
  }

  const precoAcompanhamentos = countAcomp * 2
  const precoTotal = precoSanduiche + precoAcompanhamentos

  totalMark.textContent = precoTotal.toFixed(2)

  let textoPedido = 'Você pediu: '

  const nomeSanduiche = selectSanduiche.options[selectSanduiche.selectedIndex].text.split(' ').slice(1).join(' ')
  textoPedido += nomeSanduiche

  if (countAcomp > 0) {
    textoPedido += ' com ' + acompanhamentosSelecionados.join(', ')
  }

  textoPedido += '. Total a pagar: R$ ' + precoTotal.toFixed(2)

  alert(textoPedido)
}