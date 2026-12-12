// Inicializa animações suaves ao rolar a página
AOS.init({
  once: true, // Anima apenas na primeira vez que aparece na tela
  offset: 80,
  easing: 'ease-out-cubic'
});

// Atualiza ano automático no rodapé
document.getElementById('year').textContent = new Date().getFullYear();

// Menu Mobile
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Fecha o menu mobile ao clicar em qualquer link
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// Configuração centralizada do WhatsApp (troque pelo número real dela com DDI + DDD)
const WHATSAPP_NUMBER = '5514999999999';

document.querySelectorAll('.whatsapp-btn').forEach(button => {
  button.addEventListener('click', (e) => {
    e.preventDefault();
    const customMsg = button.getAttribute('data-msg') || 'Olá! Gostaria de agendar uma avaliação.';
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(customMsg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });
});
