const botonesVer = document.querySelectorAll('.btn-ver');
const infoPanel = document.getElementById('info-panel');

// Datos de los 8 proyectos
const proyectosData = {
  "proyecto-1": {
    title: "El encanto del panda rojo",
    desc: "Página interactiva dedicada a los pandas rojos, con datos curiosos, citas inspiradoras y contacto directo. Una muestra de cómo combinar diseño, contenido y usabilidad en un proyecto web simple pero atractivo.",
    tech: ["HTML", "CSS"],
    date: "01/01/2025"
  },
  "proyecto-2": {
    title: "Descubriendo el Encanto del Panda Rojo",
    desc: "Pandaba es una página web interactiva que ofrece una visión profunda del panda rojo, combinando diseño responsivo con contenido educativo. Ideal para mostrar habilidades en desarrollo front-end y diseño centrado en el usuario.",
    tech: ["HTML", "CSS"],
    date: "05/02/2025"
  },
  "proyecto-3": {
    title: "Tienda de Ropa Femenina", 
    desc: "Violet es una tienda en línea de ropa femenina, desarrollada con HTML, CSS y JavaScript. Incluye carrito de compras, filtros de productos y diseño responsivo, demostrando habilidades en desarrollo front-end y experiencia de usuario.", 
    tech: ["HTML", "CSS"], 
    date: "10/02/2025" 
  },
  "proyecto-4": { 
    title: "Tienda en Línea de Ropa", 
    desc: "CarpiShop es una tienda en línea de ropa, desarrollada con HTML y CSS. Presenta un diseño limpio y funcional, con categorías de productos y carrito de compras, ideal para mostrar habilidades en maquetación y diseño web.", 
    tech: ["HTML", "CSS"], 
    date: "12/02/2025" 
  },
  "proyecto-5": { 
    title: "Tu Refugio Cafetero en Berndorf", 
    desc: "Descripción 5", 
    tech: ["HTML", "JS"], 
    date: "15/02/2025" 

  },
  "proyecto-6": { 
    title: "Proyecto 6", 
    desc: "Descripción 6", 
    tech: ["CSS", "JS"], 
    date: "20/02/2025" 

  },
  "proyecto-7": { 
    title: "Proyecto 7", 
    desc: "Descripción 7", 
    tech: ["HTML", "CSS", "JS"], 
    date: "22/02/2025" 

  },
  "proyecto-8": { 
    title: "Proyecto 8", 
    desc: "Descripción 8", 
    tech: ["HTML", "CSS"], 
    date: "25/02/2025" 

  }
};

// Función para mostrar info según proyecto
function mostrarInfo(id) {
  const data = proyectosData[id];

  infoPanel.innerHTML = `
    <button id="btnCloseproduct"><i class="fa-solid fa-circle-xmark"></i></button>
    <h2>${data.title}</h2>
    <p>${data.desc}</p>
    <h3>Tecnologías</h3>
    <p>${data.tech.join(", ")}</p>
    <h3>Creado</h3>
    <p>${data.date}</p>
  `;

  infoPanel.style.right = '0';

  // Configurar botón cerrar
  document.getElementById('btnCloseproduct').addEventListener('click', () => {
    infoPanel.style.right = '-300px';
  });
}

// Asignar evento a todos los botones
botonesVer.forEach(btn => {
  btn.addEventListener('click', () => {
    mostrarInfo(btn.dataset.id);
  });
});
