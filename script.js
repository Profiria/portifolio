const btnTema = document.getElementById('btn-tema');
const body = document.body;

// Verifica preferência salva anteriormente
if (localStorage.getItem('temaPortfolio') === 'dark') {
  body.classList.add('dark-theme');
  btnTema.textContent = '☀️ Modo Claro';
}

btnTema.addEventListener('click', () => {
  body.classList.toggle('dark-theme');
  
  if (body.classList.contains('dark-theme')) {
    localStorage.setItem('temaPortfolio', 'dark');
    btnTema.textContent = '☀️ Modo Claro';
  } else {
    localStorage.setItem('temaPortfolio', 'light');
    btnTema.textContent = '🌙 Modo Escuro';
  }
});
