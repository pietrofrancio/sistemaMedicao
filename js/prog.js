const buttons = document.querySelectorAll('.option')

buttons.forEach(btn => {
  btn.addEventListener('click', () => {

    // tira o ativo de todos
    buttons.forEach(b => b.classList.remove('active'))

    // adiciona no clicado
    btn.classList.add('active')
  })
})
