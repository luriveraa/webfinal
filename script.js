// ===== COLOR SELECTOR =====
const colorBtns = document.querySelectorAll('.color-btn');
const biciImg = document.getElementById('bici-color-img');

colorBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    colorBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    if (biciImg) {
      biciImg.style.opacity = '0';
      setTimeout(() => {
        biciImg.src = btn.dataset.img;
        biciImg.style.opacity = '1';
      }, 200);
    }
  });
});

// ===== MENÚ HAMBURGUESA (ACTUALIZADO) =====
document.addEventListener('DOMContentLoaded', () => {
  // Usamos querySelector para asegurarnos de capturar las clases (.clase) o IDs (#id) de tu HTML
  const menuToggle = document.getElementById('menu-toggle') || document.querySelector('.menu-toggle');
  const navLinks = document.getElementById('nav-links') || document.querySelector('.nav-links');
  const links = document.querySelectorAll('.nav-links a');

  if (menuToggle && navLinks) {
    // 1. Abrir / Cerrar al hacer clic en el botón hamburguesa
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation(); // Evita que el clic se propague al resto del documento al abrirse
      navLinks.classList.toggle('activo');
    });

    // 2. Cerrar automáticamente al hacer clic en cualquier enlace/sección
    links.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('activo');
      });
    });

    // 3. Cerrar al hacer clic en cualquier parte de la pantalla (afuera del menú)
    document.addEventListener('click', (evento) => {
      // Si el menú está abierto y el clic NO fue dentro del menú ni en el botón...
      if (navLinks.classList.contains('activo') &&
        !navLinks.contains(evento.target) &&
        !menuToggle.contains(evento.target)) {

        navLinks.classList.remove('activo');
      }
    });
  }
});


// ===== REVIEWS CAROUSEL =====
const slides = Array.from(document.querySelectorAll('.resena-slide'));
const rdots = Array.from(document.querySelectorAll('.rdot'));
const btnPrev = document.getElementById('arrow-prev');
const btnNext = document.getElementById('arrow-next');
let current = 0;

function goTo(idx) {
  slides[current].classList.remove('active');
  rdots[current].classList.remove('active');
  current = (idx + slides.length) % slides.length;
  slides[current].classList.add('active');
  rdots[current].classList.add('active');
}

if (btnPrev) btnPrev.addEventListener('click', () => goTo(current - 1));
if (btnNext) btnNext.addEventListener('click', () => goTo(current + 1));

rdots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));

// Auto-advance every 5 seconds
let autoplay = setInterval(() => goTo(current + 1), 5000);

// Pause on hover
const carousel = document.getElementById('resenas-carousel');
if (carousel) {
  carousel.addEventListener('mouseenter', () => clearInterval(autoplay));
  carousel.addEventListener('mouseleave', () => {
    autoplay = setInterval(() => goTo(current + 1), 5000);
  });
}

// ===== NAV ACTIVE LINK on scroll =====
const sections = document.querySelectorAll('section[id], footer[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.toggle('active-link', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { threshold: 0.35 });

sections.forEach(s => observer.observe(s));

// ===== NAVBAR GLASSMORPHISM ON SCROLL =====
const navbar = document.querySelector('.navbar');
const hero = document.querySelector('.hero');

if (navbar && hero) {
  // Add spacer for when navbar becomes fixed
  const spacer = document.createElement('div');
  spacer.style.display = 'none';
  spacer.style.height = navbar.offsetHeight + 'px';
  hero.insertBefore(spacer, hero.firstChild);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
      spacer.style.display = 'block';
    } else {
      navbar.classList.remove('scrolled');
      spacer.style.display = 'none';
    }
  }, { passive: true });
}

// ===== SCROLL REVEAL =====
function setupReveal() {
  // Titles
  document.querySelectorAll('.porque h2, .rutina h2, .dimensiones h2, .accesorios h2, .resenas h2, .colores-text h2').forEach(el => {
    el.classList.add('reveal');
  });

  // Subtitles
  document.querySelectorAll('.acc-subtitle, .colores-text p').forEach(el => {
    el.classList.add('reveal');
  });

  // Cards with stagger
  document.querySelectorAll('.card').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${i * 0.1}s`;
  });

  // Rutina images with stagger
  document.querySelectorAll('.rutina-img-wrap').forEach((el, i) => {
    el.classList.add('reveal-scale');
    el.style.transitionDelay = `${i * 0.12}s`;
  });

  // Dimension blocks
  document.querySelectorAll('.dim-block').forEach((el, i) => {
    el.classList.add(i === 0 ? 'reveal-left' : 'reveal-right');
  });

  // Accessory cards with stagger
  document.querySelectorAll('.acc-card').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${i * 0.08}s`;
  });

  // Cita section
  const citaLeft = document.querySelector('.cita-left');
  const citaRight = document.querySelector('.cita-right');
  if (citaLeft) citaLeft.classList.add('reveal-left');
  if (citaRight) citaRight.classList.add('reveal-right');

  // Color selector
  const coloresImgWrap = document.querySelector('.colores-img-wrap');
  const coloresText = document.querySelector('.colores-text');
  if (coloresImgWrap) coloresImgWrap.classList.add('reveal-left');
  if (coloresText) coloresText.classList.add('reveal-right');

  // Newsletter
  const newsletterInner = document.querySelector('.newsletter-inner');
  if (newsletterInner) newsletterInner.classList.add('reveal');

  // Resenas carousel
  const resenasCarousel = document.querySelector('.resenas-carousel');
  if (resenasCarousel) resenasCarousel.classList.add('reveal-scale');

  // Footer
  const footerInner = document.querySelector('.footer-inner');
  if (footerInner) footerInner.classList.add('reveal');

  // Color buttons stagger
  document.querySelectorAll('.color-btn').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${i * 0.08}s`;
  });

  // Observe all reveal elements
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
    revealObserver.observe(el);
  });
}

// Run after DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', setupReveal);
} else {
  setupReveal();
}

// ===== DIMENSIONS TOGGLE =====
const dimTags = document.querySelectorAll('.dim-tag');
dimTags.forEach(tag => {
  tag.addEventListener('click', () => {
    tag.classList.toggle('active');
  });
});
// ===== EXPANSION DE IMAGENES (SOLO MÓVIL) =====
// Este código solo se ejecutará si el ancho de la pantalla es de 900px o menos
if (window.innerWidth <= 900) {
  const imgWraps = document.querySelectorAll('.rutina-img-wrap');

  imgWraps.forEach(wrap => {
    wrap.addEventListener('click', () => {
      // Verificamos si la imagen clickeada ya está expandida
      const yaEstaExpandida = wrap.classList.contains('expandida');

      // Cerramos todas las imágenes antes de abrir la nueva
      imgWraps.forEach(w => w.classList.remove('expandida'));

      // Si no estaba expandida, le añadimos la clase para que crezca
      if (!yaEstaExpandida) {
        wrap.classList.add('expandida');
      }
    });
  });
  let ultimoScroll = 0;
  const navbar = document.querySelector('.navbar');

  window.addEventListener('scroll', () => {
    // Obtenemos la posición actual del scroll
    let scrollActual = window.pageYOffset || document.documentElement.scrollTop;

    // Evita problemas en iOS con el rebote elástico arriba de todo
    if (scrollActual < 0) scrollActual = 0;

    // Si scrollea hacia abajo Y pasó los 50px de altura, ocultamos la barra
    if (scrollActual > ultimoScroll && scrollActual > 50) {
      navbar.classList.add('ocultar');
    } else {
      // Si scrollea hacia arriba, la volvemos a mostrar
      navbar.classList.remove('ocultar');
    }

    // Guardamos la posición para la próxima comparación
    ultimoScroll = scrollActual;
  });
}