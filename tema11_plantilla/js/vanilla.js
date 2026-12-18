// Tarea 11 · Tablón de avisos con JavaScript normal (la versión de referencia)
// Cada bloque es un ejercicio: en js/app.js se hace lo mismo con jQuery.
// Con defer, cuando esto se ejecuta el DOM ya está construido.

let avisos = [...AVISOS];   // una copia: los datos de partida no se tocan


// ============================================================
// Bloque 0 · Pintar los avisos (en app.js ya viene hecho con jQuery: es el modelo)
// ============================================================

// Crea el <article> de un aviso y lo devuelve (no lo mete en la página)
function crearAviso(aviso) {
  const articulo = document.createElement("article");
  articulo.classList.add("aviso", "card", "mb-2");
  articulo.dataset.id = aviso.id;

  const cuerpo = document.createElement("div");
  cuerpo.classList.add("card-body", "py-2", "d-flex", "gap-2");

  const contenido = document.createElement("div");
  contenido.classList.add("flex-grow-1");

  const etiqueta = document.createElement("span");
  etiqueta.classList.add("badge", "me-1", COLORES[aviso.categoria]);
  etiqueta.textContent = aviso.categoria;

  const titulo = document.createElement("strong");
  titulo.textContent = aviso.titulo;

  const texto = document.createElement("p");
  texto.classList.add("mb-0", "text-body-secondary");
  texto.textContent = aviso.texto;

  const borrar = document.createElement("button");
  borrar.type = "button";
  borrar.classList.add("btn-close");
  borrar.setAttribute("aria-label", "Borrar el aviso");

  contenido.append(etiqueta, titulo, texto);
  cuerpo.append(contenido, borrar);
  articulo.append(cuerpo);
  return articulo;
}

// Vacía la lista y la vuelve a pintar con todos los avisos
function pintarAvisos() {
  const lista = document.querySelector("#lista");
  lista.replaceChildren();
  avisos.forEach((aviso) => {
    lista.append(crearAviso(aviso));
  });
  actualizarContador();
}

pintarAvisos();


// ============================================================
// Bloque 1 · Seleccionar y cambiar
// ============================================================

// El número de avisos en la etiqueta y el mensaje «No hay avisos» si no queda ninguno
function actualizarContador() {
  const total = document.querySelectorAll(".aviso").length;
  document.querySelector("#total").textContent = total;
  document.querySelector("#sinAvisos").classList.toggle("d-none", total > 0);
}

// Todos los avisos, más claros: hay que recorrerlos uno a uno
function marcarTodosLeidos() {
  const todos = document.querySelectorAll(".aviso");
  todos.forEach((aviso) => {
    aviso.classList.add("opacity-50");
  });
  console.log("Marcados como leídos:", todos.length);
}

document.querySelector("#marcarLeidos").addEventListener("click", marcarTodosLeidos);


// ============================================================
// Bloque 2 · Eventos
// ============================================================

// Tamaño del texto: un manejador por botón, y el activo se marca a mano
document.querySelectorAll(".tamano").forEach((boton) => {
  boton.addEventListener("click", (e) => {
    const lista = document.querySelector("#lista");
    const clase = e.currentTarget.dataset.clase;
    lista.classList.remove("small", "fs-5");
    if (clase !== "") {
      lista.classList.add(clase);
    }
    document.querySelectorAll(".tamano").forEach((otro) => {
      otro.classList.remove("active");
    });
    e.currentTarget.classList.add("active");
    console.log("Tamaño:", e.currentTarget.textContent);
  });
});

// Buscar mientras se escribe: se ocultan los avisos que no tienen el texto
document.querySelector("#buscar").addEventListener("input", (e) => {
  const texto = e.target.value.trim().toLowerCase();
  document.querySelectorAll(".aviso").forEach((aviso) => {
    const coincide = aviso.textContent.toLowerCase().includes(texto);
    aviso.classList.toggle("d-none", !coincide);
  });
});


// ============================================================
// Bloque 3 · Formulario
// ============================================================

// El botón abre y cierra el panel (sin animación: d-none quita o pone de golpe)
document.querySelector("#abrirNuevo").addEventListener("click", () => {
  document.querySelector("#panelNuevo").classList.toggle("d-none");
});

// Al escribir en el título, fuera el error
document.querySelector("#tituloAviso").addEventListener("input", (e) => {
  e.target.classList.remove("is-invalid");
});

// Publicar: comprobar el título, añadir el aviso arriba, vaciar el formulario y cerrar el panel
document.querySelector("#formAviso").addEventListener("submit", (e) => {
  e.preventDefault();
  const campoTitulo = document.querySelector("#tituloAviso");
  const titulo = campoTitulo.value.trim();
  campoTitulo.classList.toggle("is-invalid", titulo === "");
  if (titulo === "") {
    return;
  }
  const aviso = {
    id: Date.now(),
    titulo: titulo,
    categoria: document.querySelector("#categoriaAviso").value,
    texto: document.querySelector("#textoAviso").value.trim(),
  };
  avisos.unshift(aviso);
  document.querySelector("#lista").prepend(crearAviso(aviso));
  actualizarContador();
  e.target.reset();
  document.querySelector("#panelNuevo").classList.add("d-none");
  console.log("Aviso publicado:", aviso);
});


// ============================================================
// Bloque 4 · Preguntas frecuentes
// ============================================================

// Al pulsar una pregunta: se cierran todas y, si estaba cerrada, se abre la suya
document.querySelectorAll(".pregunta").forEach((pregunta) => {
  pregunta.addEventListener("click", (e) => {
    const actual = e.currentTarget;
    const abierta = actual.getAttribute("aria-expanded") === "true";
    document.querySelectorAll(".pregunta").forEach((otra) => {
      otra.setAttribute("aria-expanded", "false");
      otra.querySelector(".signo").textContent = "+";
      otra.nextElementSibling.classList.add("d-none");
    });
    if (!abierta) {
      actual.setAttribute("aria-expanded", "true");
      actual.querySelector(".signo").textContent = "−";
      actual.nextElementSibling.classList.remove("d-none");
    }
  });
});


// ============================================================
// Bloque 5 · Borrar con efecto
// ============================================================

// Un solo manejador en la lista (delegación): vale también para los avisos nuevos
document.querySelector("#lista").addEventListener("click", (e) => {
  const boton = e.target.closest(".btn-close");
  if (boton === null) {
    return;
  }
  const aviso = boton.closest(".aviso");
  const id = Number(aviso.dataset.id);
  avisos = avisos.filter((a) => a.id !== id);
  // El efecto: una animación de la opacidad y, cuando termina, fuera
  const animacion = aviso.animate([{ opacity: 1 }, { opacity: 0 }], 300);
  animacion.onfinish = () => {
    aviso.remove();
    actualizarContador();
  };
  console.log("Aviso borrado:", id);
});
