const convidados = []

const inputNome = document.getElementById('convidado')
const lista = document.getElementById('lista_convidados')
const botoes = document.querySelectorAll('form button')

botoes[0].addEventListener('click', () => { 
  const nome = inputNome.value.trim()
  if (nome === '') {
    alert('Digite um nome para cadastrar.')
    return
  }
  if (convidados.length >= 10) {
    alert('A lista está cheia. Não é possível cadastrar mais nomes.')
    return
  }
  convidados.push(nome)
  alert(`"${nome}" cadastrado com sucesso!`)
  inputNome.value = ''
  inputNome.focus()
  mostrarLista()
})

botoes[1].addEventListener('click', () => { 
  const nome = inputNome.value.trim()
  if (nome === '') {
    alert('Digite o nome que deseja remover.')
    return
  }
  const index = convidados.indexOf(nome)
  if (index === -1) {
    alert(`O nome "${nome}" não está na lista.`)
    return
  }
  convidados.splice(index, 1)
  alert(`"${nome}" removido com sucesso!`)
  inputNome.value = ''
  inputNome.focus()
  mostrarLista()
})

botoes[2].addEventListener('click', () => { 
  if (convidados.length === 0) {
    alert('Nenhum convidado cadastrado.')
    return
  }
  mostrarLista()
  alert('Convidados cadastrados:\n' + convidados.slice().sort().join('\n'))
})

function mostrarLista() {
  lista.innerHTML = ''
  const ordenados = convidados.slice().sort()
  for (const nome of ordenados) {
    const li = document.createElement('li')
    li.textContent = nome
    lista.appendChild(li)
  }
}