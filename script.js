const menuOpenButton = document.querySelector("#menu-open-button");
const menuCloseButton = document.querySelector("#menu-close-button");

menuOpenButton.addEventListener("click", () => {
  document.body.classList.toggle("show-mobile-menu");
});

menuCloseButton.addEventListener("click", () => menuOpenButton.click());

/* contact model */
const contactModal = document.getElementById('modelContact');
const openContact = document.getElementById('modalOpenContact');
const closeContact = document.getElementById('modalCloseBtn');

openContact.addEventListener('click', () => {
  contactModal.style.display = 'flex';
});

closeContact.addEventListener('click', () => {
  contactModal.style.display = 'none';
});

/* const cajas = document.querySelectorAll('.proyecto-caja');

function animarScroll() {
  const trigger = window.innerHeight * 0.85;

  cajas.forEach(caja => {
    const top = caja.getBoundingClientRect().top;

    if (top < trigger) {
      caja.classList.add('visible');
    } else {
      caja.classList.remove('visible');
    }
  });
}

window.addEventListener('scroll', animarScroll);
animarScroll(); // Ejecuta al cargar
 */

