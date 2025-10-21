// ===============================
// MODAL DE PRODUCTO
// ===============================
const modal = document.getElementById('product-modal');
const overlay = document.getElementById('modal-overlay');
const closeModalBtn = document.getElementById('modal-close');

const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalPrice = document.getElementById('modal-price');

// Datos de los productos destacados (podemos pasar a JSON luego)
const productosDestacados = [
  {
    name: "Galletas Marshmellow",
    desc: "Crujientes por fuera, suaves por dentro, con trozos de malvaviscos.",
    price: "$4.500 / unidad",
    img: "src/img/cookies/cookie3.png"
  },
  {
    name: "Brownie Oreo",
    desc: "Delicioso brownie artesanal con Galletas Oreo y textura húmeda irresistible.",
    price: "$5.000 / unidad",
    img: "src/img/brownies/brownie.png"
  },
  {
    name: "Galletas de Milka",
    desc: "100gr de galleta con chunks de chocolate y relleno de Milka",
    price: "$4.800 / unidad",
    img: "src/img/cookies/cookie1-1.png"
  }
];

// Asignar evento a todos los botones “Ver más”
document.querySelectorAll('.product-card .btn-primary').forEach((btn, index) => {
  btn.addEventListener('click', () => {
    const p = productosDestacados[index];
    modalImg.src = p.img;
    modalTitle.textContent = p.name;
    modalDesc.textContent = p.desc;
    modalPrice.textContent = p.price;

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // evitar scroll
  });
});

// Cerrar modal
const closeModal = () => {
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
};

overlay.addEventListener('click', closeModal);
closeModalBtn.addEventListener('click', closeModal);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});