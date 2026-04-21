// Seleciona o ícone de menu e a lista de links
const menuIcon = document.getElementById('menu-icon');
const navLinks = document.querySelector('.nav-links');

// Alterna a classe 'active' no menu ao clicar no ícone
menuIcon.addEventListener('click', function () {
  navLinks.classList.toggle('active');
});

// Fecha o menu ao clicar em qualquer link
document.querySelectorAll('.nav-links li a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});


// Seleciona os elementos
const form = document.querySelector('#contact-form');
const inputNome = document.querySelector('#nome');
const inputEmail = document.querySelector('#email');
const inputMensagem = document.querySelector('#mensagem');

// Evento de envio do formulário
form.addEventListener('submit', function (event) {
  event.preventDefault();

  const nome = inputNome.value.trim();
  const email = inputEmail.value.trim();
  const mensagem = inputMensagem.value.trim();

  // Validação de campos e formato de email
  if (!nome || !email || !mensagem) {
    alert('Por favor, preencha todos os campos.');
    return;
  }

  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!emailValido) {
    alert('Por favor, insira um e-mail válido.');
    return;
  }

  // Simulação de envio
  alert('Mensagem enviada com sucesso!');

  // Limpa os campos
  form.reset();
});