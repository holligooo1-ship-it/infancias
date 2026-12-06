// ===== SISTEMA DE PESTAÑAS =====
document.addEventListener('DOMContentLoaded', function () {
  const botones = document.querySelectorAll('.tab-btn');
  const contenidos = document.querySelectorAll('.tab-content');

  botones.forEach(function (btn) {
    btn.addEventListener('click', function () {
      // 1. Quitar la clase "active" y el "aria-selected" de TODOS los botones
      botones.forEach(function (b) {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });

      // 2. Ocultar TODOS los contenidos
      contenidos.forEach(function (c) {
        c.classList.remove('active');
      });

      // 3. Activar el botón que se presionó
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      // 4. Buscar el ID del contenido y mostrarlo
      const destinoId = btn.getAttribute('data-tab');
      const destino = document.getElementById(destinoId);

      if (destino) {
        destino.classList.add('active');
      } else {
        console.error("No se encontró el contenido para la pestaña:", destinoId);
      }

      // 5. En móvil, centrar la pestaña activa dentro del nav horizontal
      if (window.innerWidth <= 720) {
        btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }

      // 6. Subir al inicio del contenido al cambiar de pestaña (móvil)
      if (window.innerWidth <= 720) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });
});

// ===== BOTONES "VER MÁS" Y "VER ACCIONES" =====
function toggleDetalle(boton) {
  const detalles = boton.nextElementSibling;
  if (!detalles) return;

  const estaAbierto = detalles.classList.toggle('abierto');

  // Cambiar el texto del botón dependiendo del estado
  if (boton.textContent.trim() === 'Ver acciones' || boton.textContent.trim() === 'Ocultar acciones') {
    boton.textContent = estaAbierto ? 'Ocultar acciones' : 'Ver acciones';
  } else {
    boton.textContent = estaAbierto ? 'Ver menos' : 'Ver más';
  }
}

// ===== FUNCIÓN PARA ABRIR Y CERRAR IMÁGENES (LIGHTBOX) =====
function abrirModal(rutaImagen) {
  const modal = document.getElementById("miModal");
  const imgModal = document.getElementById("imgModal");
  modal.style.display = "block";
  imgModal.src = rutaImagen;
  document.body.style.overflow = "hidden";   // bloquea el scroll del fondo
}

function cerrarModal() {
  document.getElementById("miModal").style.display = "none";
  document.body.style.overflow = "";          // restaura el scroll
}

// Cerrar la ventana si se hace clic afuera de la imagen
window.addEventListener('click', function (event) {
  const modal = document.getElementById("miModal");
  if (event.target == modal) {
    cerrarModal();
  }
});

// Cerrar la ventana con la tecla ESC (accesibilidad)
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    const modal = document.getElementById("miModal");
    if (modal && modal.style.display === "block") {
      cerrarModal();
    }
  }
});

// ===== ACORDEÓN DE VIDEOS Y GUIONES (PESTAÑA VOCES) =====
function toggleAcordeon(boton) {
  const item = boton.closest('.video-item, .guion-item');
  if (!item) return;

  const contenido = item.querySelector('.video-contenido, .guion-contenido');
  if (!contenido) return;

  const estaAbierto = item.classList.toggle('abierto');

  if (estaAbierto) {
    // Ajustar la altura al contenido real (evita transiciones instantáneas)
    contenido.style.maxHeight = contenido.scrollHeight + 40 + 'px';

    // Cargar el iframe de YouTube solo cuando se abre (rendimiento)
    const iframe = item.querySelector('iframe[data-src]');
    if (iframe && !iframe.getAttribute('src')) {
      iframe.setAttribute('src', iframe.dataset.src);
    }
  } else {
    contenido.style.maxHeight = '0px';
  }
}
