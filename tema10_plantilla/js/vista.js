/*
  Tarea 10 · DWEC · [Tu nombre y apellidos]
  vista.js: la VISTA. Solo pinta: recibe el pedido y lo enseña en la página.
  Las funciones pintar… y anotar son observadores: se suscriben al pedido en app.js.
  Viene hecho, menos tu observador firmar(), al final (ejercicio 3).
*/

// 1.4 → "1,40 €"
export function formatearPrecio(euros) {
  return euros.toLocaleString("es-ES", { style: "currency", currency: "EUR" });
}

// La lista de bebidas, con su botón para quitarla, y el total
export function pintarPedido(pedido) {
  const lista = document.querySelector("#lineas");
  lista.textContent = "";

  if (pedido.bebidas.length === 0) {
    const vacio = document.createElement("li");
    vacio.classList.add("list-group-item", "text-body-secondary");
    vacio.textContent = "El pedido está vacío.";
    lista.append(vacio);
  }

  pedido.bebidas.forEach((bebida, posicion) => {
    const li = document.createElement("li");
    li.classList.add("list-group-item", "d-flex", "align-items-center", "gap-2");

    const nombre = document.createElement("span");
    nombre.classList.add("flex-grow-1");
    nombre.textContent = bebida.nombre;

    const precio = document.createElement("span");
    precio.classList.add("fw-semibold");
    precio.textContent = formatearPrecio(bebida.precio());

    const quitar = document.createElement("button");
    quitar.type = "button";
    quitar.classList.add("btn-close");
    quitar.setAttribute("aria-label", "Quitar");
    quitar.dataset.posicion = posicion;        // data-posicion="0", "1"…: el controlador sabe cuál quitar

    li.append(nombre, precio, quitar);
    lista.append(li);
  });

  document.querySelector("#total").textContent = formatearPrecio(pedido.total());
}

// "1 bebida", "3 bebidas"
function cuantas(pedido) {
  const n = pedido.bebidas.length;
  return n === 1 ? "1 bebida" : `${n} bebidas`;
}

// El contador de la cabecera del pedido
export function pintarContador(pedido) {
  document.querySelector("#contador").textContent = cuantas(pedido);
}

// Una línea en el registro de avisos, con la hora (las más nuevas, arriba; como mucho, seis)
export function anotar(pedido) {
  const registro = document.querySelector("#registro");
  const hora = new Date().toLocaleTimeString("es-ES");
  const li = document.createElement("li");
  li.textContent = `${hora} · Pedido actualizado: ${cuantas(pedido)}, ${formatearPrecio(pedido.total())}.`;
  registro.prepend(li);
  if (registro.children.length > 6) {
    registro.lastElementChild.remove();
  }
}


// TODO (ejercicio 3): tu observador. Escribe y exporta la función firmar(pedido), que escriba en #firma
//       «Te atiende [tu nombre] · 3 bebidas». Para el número de bebidas, usa cuantas(pedido), que está arriba.
//       Pista: como en pintarContador, con document.querySelector("#firma").textContent = `…`;
