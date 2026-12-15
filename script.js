// Inicializa animações suaves ao rolar a página
AOS.init({
  once: false, // Permite que a animação aconteça suavemente ao navegar
  mirror: false,
  offset: 70,
  duration: 950,
  easing: 'ease-out-cubic'
});

// Atualiza ano automático no rodapé
document.getElementById('year').textContent = new Date().getFullYear();

// Cria barra de progresso dourada no topo
const progressBar = document.createElement('div');
progressBar.className = 'scroll-progress';
document.body.appendChild(progressBar);

// Menu Mobile
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Função de Scroll Suave customizado com desaceleração elegante
function smoothScrollTo(targetPosition, duration = 900) {
  const startPosition = window.pageYOffset;
  const distance = targetPosition - startPosition;
  let startTime = null;

  function easeInOutCubic(t) {
    return t < 0.5
      ? 4 * t * t * t
      : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function animation(currentTime) {
    if (startTime === null) startTime = currentTime;
    const timeElapsed = currentTime - startTime;
    const progress = Math.min(timeElapsed / duration, 1);
    const ease = easeInOutCubic(progress);

    window.scrollTo(0, startPosition + distance * ease);

    if (timeElapsed < duration) {
      requestAnimationFrame(animation);
    }
  }

  requestAnimationFrame(animation);
}

// Intercepta todos os cliques em links internos (#inicio, #sobre, #procedimentos, etc.)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#' || targetId.length <= 1) return;

    const targetElement = document.querySelector(targetId);
    if (!targetElement) return;

    e.preventDefault();
    navLinks.classList.remove('active');

    // Desconta a altura da barra fixa para o título não ficar escondido
    const navbarHeight = document.getElementById('navbar').offsetHeight;
    const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight + 10;

    smoothScrollTo(targetPosition, 950);

    // Aplica um pulso suave de entrada no conteúdo da seção de destino
    const innerContainer = targetElement.querySelector('.container');
    if (innerContainer) {
      innerContainer.classList.remove('section-animate-focus');
      void innerContainer.offsetWidth; // Reinicia a animação CSS
      innerContainer.classList.add('section-animate-focus');
    }
  });
});

// Atualiza navbar, barra de progresso e link ativo ao rolar
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a[href^="#"]');

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;

  // Encolhe levemente a navbar ao rolar
  if (scrollTop > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Atualiza barra de progresso no topo
  const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrollPercent = (scrollTop / docHeight) * 100;
  progressBar.style.width = `${scrollPercent}%`;

  // Destaca no menu a seção atual
  let currentSection = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 140;
    if (scrollTop >= sectionTop) {
      currentSection = section.getAttribute('id');
    }
  });

  navItems.forEach(link => {
    link.classList.remove('active-link');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active-link');
    }
  });
});

// Configuração centralizada do WhatsApp
const WHATSAPP_NUMBER = '5514981484765';

document.querySelectorAll('.whatsapp-btn').forEach(button => {
  button.addEventListener('click', (e) => {
    e.preventDefault();
    const customMsg = button.getAttribute('data-msg') || 'Olá! Gostaria de agendar uma avaliação.';
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(customMsg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });
});
