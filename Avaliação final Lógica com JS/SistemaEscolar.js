const alunos = []

const nome = document.getElementById('nome')
const primeiro = document.getElementById('primeiro')
const segundo = document.getElementById('segundo')
const terceiro = document.getElementById('terceiro')
const quarto = document.getElementById('quarto')

const btnCadastrar = document.querySelector('button:nth-of-type(1)')
const btnRelatorio = document.querySelector('button:nth-of-type(2)')

const listaAlunos = document.getElementById('lista_alunos')

function status(media) {
  if (media >= 7) return 'Aprovado'
  if (media >= 4) return 'Em Recuperação'
  return 'Reprovado'
}

btnCadastrar.onclick = function() {
  let n = nome.value.trim()
  let notas = [
    Number(primeiro.value),
    Number(segundo.value),
    Number(terceiro.value),
    Number(quarto.value)
  ]

  if (n === '') {
    alert('Digite o nome do aluno')
    return
  }

  for (let i = 0; i < notas.length; i++) {
    if (isNaN(notas[i]) || notas[i] < 0 || notas[i] > 10) {
      alert('Digite notas válidas de 0 a 10')
      return
    }
  }

  let media = (notas[0] + notas[1] + notas[2] + notas[3]) / 4
  alunos.push({nome: n, media: media, status: status(media)})

  alert('Aluno ' + n + ' cadastrado!')

  nome.value = ''
  primeiro.value = ''
  segundo.value = ''
  terceiro.value = ''
  quarto.value = ''
}

btnRelatorio.onclick = function() {
  listaAlunos.innerHTML = ''
  for (let i = 0; i < alunos.length; i++) {
    let li = document.createElement('li')
    li.textContent = alunos[i].nome + ' - ' + alunos[i].status
    listaAlunos.appendChild(li)
  }
}