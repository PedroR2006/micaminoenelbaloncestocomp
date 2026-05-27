
/**
 * Resalta el enlace de navegación correspondiente
 * a la página que el usuario está visitando.
 */
function setActiveNav() {
  // Obtiene el nombre del archivo actual
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  // Selecciona todos los enlaces de navegación
  const navLinks = document.querySelectorAll('nav ul li a');

  navLinks.forEach(function(link) {
    const linkPage = link.getAttribute('href').split('/').pop();

    // Agrega la clase 'active' al enlace correspondiente
    if (linkPage === currentPage) {
      link.classList.add('active');
    }
  });
}

/* ============================================================
   2. ANIMACIONES AL HACER SCROLL
   Revela elementos cuando entran en la pantalla
   ============================================================ */

/**
 * Inicializa el observador de intersección para
 * animar elementos cuando el usuario hace scroll.
 */
function initScrollAnimations() {
  // Agrega clase inicial de invisible a las tarjetas
  const cards = document.querySelectorAll('.card, .content-card, .player-card');

  cards.forEach(function(card) {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  // Observador que activa la animación al entrar en pantalla
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        // Deja de observar una vez animado
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,       // Se activa cuando 10% del elemento es visible
    rootMargin: '0px 0px -30px 0px'
  });

  // Observa cada tarjeta
  cards.forEach(function(card) {
    observer.observe(card);
  });
}

/* ============================================================
   3. VALIDACIÓN DEL FORMULARIO DE CONTACTO
   Valida los campos antes de enviar el formulario
   ============================================================ */

/**
 * Valida que el correo electrónico tenga formato correcto.
 * @param {string} email - El correo a validar
 * @returns {boolean} true si es válido
 */
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Muestra un mensaje de error bajo un campo de formulario.
 * @param {HTMLElement} field - El campo con error
 * @param {string} message - El mensaje de error
 */
function showError(field, message) {
  // Elimina error previo si existe
  const prevError = field.parentNode.querySelector('.error-msg');
  if (prevError) prevError.remove();

  // Crea y muestra el nuevo mensaje de error
  const error = document.createElement('span');
  error.className = 'error-msg';
  error.textContent = message;
  error.style.color = '#ff4444';
  error.style.fontSize = '13px';
  error.style.display = 'block';
  error.style.marginTop = '4px';
  field.parentNode.appendChild(error);
  field.style.borderColor = '#ff4444';
}

/**
 * Limpia los errores de un campo de formulario.
 * @param {HTMLElement} field - El campo a limpiar
 */
function clearError(field) {
  const prevError = field.parentNode.querySelector('.error-msg');
  if (prevError) prevError.remove();
  field.style.borderColor = '';
}

/**
 * Inicializa la validación del formulario de contacto.
 * Se llama cuando la página de contacto carga.
 */
function initContactForm() {
  const form = document.getElementById('contact-form');

  // Solo ejecuta si existe el formulario en la página
  if (!form) return;

  const nameField    = document.getElementById('name');
  const emailField   = document.getElementById('email');
  const subjectField = document.getElementById('subject');
  const messageField = document.getElementById('message');
  const successMsg   = document.getElementById('form-success');

  // Limpiar errores en tiempo real mientras el usuario escribe
  [nameField, emailField, subjectField, messageField].forEach(function(field) {
    field.addEventListener('input', function() {
      clearError(field);
    });
  });

  // Manejar el envío del formulario
  form.addEventListener('submit', function(event) {
    event.preventDefault(); // Previene recarga de página
    let hasErrors = false;

    // Validar nombre (mínimo 2 caracteres)
    if (!nameField.value.trim() || nameField.value.trim().length < 2) {
      showError(nameField, 'Por favor ingresa tu nombre completo.');
      hasErrors = true;
    }

    // Validar correo electrónico
    if (!emailField.value.trim() || !isValidEmail(emailField.value.trim())) {
      showError(emailField, 'Por favor ingresa un correo electrónico válido.');
      hasErrors = true;
    }

    // Validar asunto
    if (!subjectField.value.trim()) {
      showError(subjectField, 'Por favor selecciona un asunto.');
      hasErrors = true;
    }

    // Validar mensaje (mínimo 10 caracteres)
    if (!messageField.value.trim() || messageField.value.trim().length < 10) {
      showError(messageField, 'El mensaje debe tener al menos 10 caracteres.');
      hasErrors = true;
    }

    // Si no hay errores, mostrar mensaje de éxito
    if (!hasErrors) {
      form.style.display = 'none';
      successMsg.style.display = 'block';
    }
  });
}

/* ============================================================
   4. MENÚ HAMBURGUESA (MÓVIL)
   Muestra/oculta el menú en pantallas pequeñas
   ============================================================ */

/**
 * Inicializa el botón de menú hamburguesa para móviles.
 */
function initHamburgerMenu() {
  const hamburger = document.getElementById('hamburger-btn');
  const navMenu   = document.getElementById('main-nav');

  if (!hamburger || !navMenu) return;

  hamburger.addEventListener('click', function() {
    const isOpen = navMenu.classList.toggle('nav-open');
    hamburger.setAttribute('aria-expanded', isOpen);
    hamburger.textContent = isOpen ? '✕' : '☰';
  });
}

/* ============================================================
   5. AÑO AUTOMÁTICO EN EL FOOTER
   Actualiza el año del copyright automáticamente
   ============================================================ */

/**
 * Inserta el año actual en todos los elementos con
 * la clase 'current-year' dentro del footer.
 */
function setCurrentYear() {
  const yearElements = document.querySelectorAll('.current-year');
  const currentYear  = new Date().getFullYear();

  yearElements.forEach(function(el) {
    el.textContent = currentYear;
  });
}

/* ============================================================
   INICIALIZACIÓN PRINCIPAL
   Ejecuta todas las funciones cuando el DOM está listo
   ============================================================ */
document.addEventListener('DOMContentLoaded', function() {
  setActiveNav();          // Marca enlace activo en navegación
  initScrollAnimations();  // Activa animaciones de scroll
  initContactForm();       // Inicializa validación de formulario
  initHamburgerMenu();     // Inicializa menú hamburguesa
  setCurrentYear();        // Actualiza año en footer
});

/* ============================================================
   6. SET PLAYS - DIAGRAMAS INTERACTIVOS
   Muestra el diagrama de la jugada seleccionada al hacer clic
   en los botones. Usa getElementById y classList del DOM.
   ============================================================ */

/**
 * Muestra el diagrama de la jugada seleccionada
 * y oculta los demás. Actualiza el botón activo.
 * @param {string} jugada - El ID de la jugada a mostrar
 */
function mostrarJugada(jugada) {
  // Ocultar todos los diagramas quitando la clase "active"
  var diagramas = document.querySelectorAll('.sp-diagram');
  diagramas.forEach(function(d) {
    d.classList.remove('active');
  });

  // Quitar clase activa de todos los botones
  var botones = document.querySelectorAll('.sp-btn');
  botones.forEach(function(b) {
    b.classList.remove('sp-btn-active');
  });

  // Mostrar el diagrama seleccionado
  var diagramaActivo = document.getElementById('play-' + jugada);
  if (diagramaActivo) {
    diagramaActivo.classList.add('active');
  }

  // Marcar el botón clickeado como activo
  var botonClickeado = event.target;
  botonClickeado.classList.add('sp-btn-active');
}
