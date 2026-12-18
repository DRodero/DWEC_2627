// Tarea 11 · Tablón de avisos con jQuery
// Traduce a jQuery, bloque a bloque, lo que hace js/vanilla.js: la página tiene que funcionar igual.
// En este archivo, nada de querySelector, addEventListener ni classList: todo con jQuery.
// En los manejadores de jQuery, function y $(this); en los métodos de los arrays, flechas, como siempre.

let avisos = [...AVISOS];   // una copia: los datos de partida no se tocan


// ============================================================
// Bloque 0 · Pintar los avisos (MODELO: viene hecho)
// ============================================================
// Compáralo con el bloque 0 de vanilla.js: es lo mismo, con menos de la mitad de líneas.

// Crea el <article> de un aviso y lo devuelve como objeto jQuery (no lo mete en la página)
function crearAviso(aviso) {
  const etiqueta = $("<span>").addClass("badge me-1 " + COLORES[aviso.categoria]).text(aviso.categoria);
  const titulo = $("<strong>").text(aviso.titulo);
  const texto = $("<p>").addClass("mb-0 text-body-secondary").text(aviso.texto);
  const borrar = $("<button>", { type: "button", class: "btn-close", "aria-label": "Borrar el aviso" });
  const contenido = $("<div>").addClass("flex-grow-1").append(etiqueta, titulo, texto);
  const cuerpo = $("<div>").addClass("card-body py-2 d-flex gap-2").append(contenido, borrar);
  return $("<article>").addClass("aviso card mb-2").attr("data-id", aviso.id).append(cuerpo);
}

// Vacía la lista y la vuelve a pintar con todos los avisos
function pintarAvisos() {
  $("#lista").empty().append(avisos.map(crearAviso));
  actualizarContador();
}


// ============================================================
// Bloque 1 · Seleccionar y cambiar  (ejercicio 1)
// ============================================================

// El número de avisos en la etiqueta y el mensaje «No hay avisos» si no queda ninguno
function actualizarContador() {
  // TODO: cuenta los .aviso con .length y escríbelo en #total con .text()
  // TODO: #sinAvisos lleva d-none si hay avisos: .toggleClass("d-none", condición)
}

// Todos los avisos, más claros
function marcarTodosLeidos() {
  // TODO: la clase opacity-50 a todos los .aviso, en una línea y sin forEach
  // TODO: un console.log con cuántos avisos se han marcado
}


// ============================================================
// Cuando el documento está preparado
// ============================================================
$(function () {
  pintarAvisos();
  $("#marcarLeidos").on("click", marcarTodosLeidos);   // así se engancha un evento con jQuery


  // ----------------------------------------------------------
  // Bloque 2 · Eventos  (ejercicio 2)
  // ----------------------------------------------------------
  // TODO: un solo on("click") para los tres botones .tamano:
  //   - a #lista se le quitan "small fs-5" y se le pone la clase del botón: $(this).data("clase")
  //   - el botón pulsado, active; sus hermanos, sin active: .siblings()
  //   - un console.log con el texto del botón

  // TODO: on("input") en #buscar:
  //   - el texto con $(this).val(), sin espacios y en minúsculas
  //   - recorre los .aviso con .each() y muestra u oculta cada uno con .toggle(true/false),
  //     según si su .text() incluye el texto buscado


  // ----------------------------------------------------------
  // Bloque 3 · Formulario  (ejercicio 3)
  // ----------------------------------------------------------
  // TODO: #abrirNuevo abre y cierra #panelNuevo con .slideToggle()

  // TODO: al escribir en #tituloAviso, se le quita is-invalid

  // TODO: on("submit") en #formAviso, como en vanilla.js:
  //   - e.preventDefault()
  //   - el título con .val().trim(); is-invalid con .toggleClass(…, titulo === ""); si está vacío, return
  //   - el objeto del aviso (id: Date.now(), titulo, categoria y texto con .val())
  //   - avisos.unshift(aviso), $("#lista").prepend(crearAviso(aviso)) y actualizarContador()
  //   - this.reset() (this es el formulario) y cierra el panel con .slideUp()
  //   - un console.log con el aviso publicado


  // ----------------------------------------------------------
  // Bloque 4 · Preguntas frecuentes  (ejercicio 4)
  // ----------------------------------------------------------
  // TODO: on("click") en las .pregunta:
  //   - ¿estaba abierta? Mira su atributo aria-expanded con .attr()
  //   - todas las preguntas: aria-expanded "false" y su .signo con "+" (.find())
  //   - todas las respuestas: .slideUp()
  //   - si no estaba abierta: la suya, aria-expanded "true" y "−", y su respuesta con .next() y .slideDown()


  // ----------------------------------------------------------
  // Bloque 5 · Borrar con efecto  (ejercicio 5)
  // ----------------------------------------------------------
  // TODO: un solo on("click", ".btn-close", …) en #lista (delegación: vale también para los avisos nuevos)
  //   - el aviso con $(this).closest(".aviso") y su id con .data("id")
  //   - fuera del array con filter()
  //   - .fadeOut(300, function () { … }) y, al terminar, $(this).remove() y actualizarContador()
  //   - un console.log con el id borrado
});
