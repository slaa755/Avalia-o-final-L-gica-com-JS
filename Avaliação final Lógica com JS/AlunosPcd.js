let botao = document.querySelector('button')

botao.addEventListener('click', function() {
    let alunosSemPCD = document.getElementById('alunos').value
    let alunosComPCD = document.getElementById('alunos_pcd').value

    alunosSemPCD = Number(alunosSemPCD)
    alunosComPCD = Number(alunosComPCD)

    let total = alunosSemPCD + alunosComPCD
    let percentual = (alunosComPCD / total) * 100

    document.getElementById('total_alunos').textContent = total
    document.getElementById('percentual_pcd').textContent = percentual.toFixed(2)
})