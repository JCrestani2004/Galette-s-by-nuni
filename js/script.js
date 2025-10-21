document.addEventListener("DOMContentLoaded", function () {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const navToggle = document.getElementById("nav-toggle");
  const mainNav = document.getElementById("main-nav");

  navToggle?.addEventListener("click", function () {
    const isOpen = mainNav.classList.toggle("open");
    this.classList.toggle("active", isOpen);
    this.setAttribute("aria-expanded", String(isOpen));
    this.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
  });

  // small parallax for the floater pieces (respect prefers-reduced-motion)
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (!prefersReduced) {
    const floaters = document.querySelectorAll(".floater");
    // Move floaters slightly based on mouse position
    window.addEventListener("mousemove", (e) => {
      const { innerWidth, innerHeight } = window;
      const xPct = e.clientX / innerWidth - 0.5;
      const yPct = e.clientY / innerHeight - 0.5;

      floaters.forEach((el, idx) => {
        const speed = parseFloat(el.dataset.speed) || 0.6 + idx * 0.1;
        const tx = xPct * 20 * speed;
        const ty = yPct * 12 * speed;
        el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      });
    });
  }
});

// Animación de aparición en scroll (vanilla JS)
const faders = document.querySelectorAll(".fade-in");
const appearOptions = { threshold: 0.2 };
const appearOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach((el) => appearOnScroll.observe(el));

// ===============================
// CATÁLOGO DE PRODUCTOS
// ===============================
const productosCatalogo = [
  {
    nombre: "Galletas Choco Chip",
    categoria: "galletas",
    img: "src/img/cookies/choco-chip.png",
    desc: "Crujientes por fuera y suaves por dentro.",
    price: "$4.500 / pack",
  },
  {
    nombre: "Brownie Clásico",
    categoria: "brownies",
    img: "src/img/cookies/brownie.png",
    desc: "Intenso sabor a cacao con textura húmeda.",
    price: "$5.000 / unidad",
  },
  {
    nombre: "Galletas Red Velvet",
    categoria: "galletas",
    img: "src/img/cookies/redvelvet.png",
    desc: "Notas de vainilla y chocolate, chips blancos.",
    price: "$4.800 / pack",
  },
  {
    nombre: "Brownie Oreo",
    categoria: "brownies",
    img: "src/img/cookies/brownie-oreo.png",
    desc: "Brownie con trozos de galleta Oreo y chocolate.",
    price: "$5.200 / unidad",
  },
  {
    nombre: "Galletas Avena & Miel",
    categoria: "galletas",
    img: "src/img/cookies/avena-miel.png",
    desc: "Suaves y aromáticas, con un toque natural.",
    price: "$4.300 / pack",
  },
];

const catalogoGrid = document.getElementById("catalogo-grid");
const filtroBtns = document.querySelectorAll(".filter-btn");

// Renderizar productos
function renderCatalogo(categoria = "all") {
  catalogoGrid.innerHTML = "";
  const filtrados =
    categoria === "all"
      ? productosCatalogo
      : productosCatalogo.filter((p) => p.categoria === categoria);

  filtrados.forEach((p) => {
    const card = document.createElement("article");
    card.classList.add("product-card", "fade-in");
    card.innerHTML = `
      <img src="${p.img}" alt="${p.nombre}" class="product-img" loading="lazy">
      <h3 class="product-name">${p.nombre}</h3>
      <p class="product-desc">${p.desc}</p>
      <p class="product-price">${p.price}</p>
      <button class="btn btn-primary btn-catalogo">Ver más</button>
    `;
    catalogoGrid.appendChild(card);
  });

  // Animación de aparición
  const faders = document.querySelectorAll(".fade-in");
  faders.forEach((el) => el.classList.add("is-visible"));
}

// Filtros
filtroBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filtroBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderCatalogo(btn.dataset.filter);
  });
});

// Render inicial
renderCatalogo();

// Reutilizar el modal para los productos del catálogo
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("btn-catalogo")) {
    const card = e.target.closest(".product-card");
    const nombre = card.querySelector(".product-name").textContent;
    const producto = productosCatalogo.find((p) => p.nombre === nombre);
    if (producto) {
      modalImg.src = producto.img;
      modalTitle.textContent = producto.nombre;
      modalDesc.textContent = producto.desc;
      modalPrice.textContent = producto.price;
      modal.classList.add("active");
      document.body.style.overflow = "hidden";
    }
  }
});

// ===============================
// FORMULARIO DE PEDIDOS (solo WhatsApp)
// ===============================
const pedidoForm = document.getElementById("pedido-form");
const feedback = document.getElementById("form-feedback");

pedidoForm?.addEventListener("submit", (e) => {
  e.preventDefault();

  const nombre = pedidoForm.nombre.value.trim();
  const producto = pedidoForm.producto.value.trim();
  const cantidad = pedidoForm.cantidad.value.trim();
  const direccion = pedidoForm.direccion.value.trim();
  const metodoPago = pedidoForm.metodoPago.value.trim();

  if (!nombre || !producto || !cantidad || !direccion || !metodoPago) {
    feedback.textContent = "Por favor completa todos los campos requeridos.";
    feedback.style.color = "red";
    return;
  }

  const texto = `🍪 *Nuevo Pedido - Galette's by Nuni* 🍪
👤 *Nombre:* ${nombre}
📦 *Producto:* ${producto}
🔢 *Cantidad:* ${cantidad}
📍 *Dirección:* ${direccion}
💬 *Metodo de pago:* ${metodoPago}`;

  const encodedText = encodeURIComponent(texto);
  const numero = "584144305002"; // cambia este número a tu WhatsApp oficial
  const url = `https://wa.me/${numero}?text=${encodedText}`;

  // Mostrar mensaje de feedback
  feedback.textContent = "Abriendo WhatsApp...";
  feedback.style.color = "#2a0d07";

  setTimeout(() => {
    window.open(url, "_blank");
    pedidoForm.reset();
    feedback.textContent = "¡Mensaje preparado! Verifica en WhatsApp 📱";
  }, 800);

  // Limpia el mensaje después de unos segundos
  setTimeout(() => {
    feedback.textContent = "";
  }, 4000);
});
