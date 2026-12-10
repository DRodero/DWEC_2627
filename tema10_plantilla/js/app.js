/*
  Tarea 10 · DWEC · [Tu nombre y apellidos]
  Cafetería con patrones.

  app.js es el CONTROLADOR: escucha a la página y le pide cosas al modelo (el pedido).
  No pinta nada: la vista se entera sola de los cambios, porque está suscrita al pedido.

  Cómo usar esta plantilla:
  · Escribe tu código donde pone TODO y, cuando termines, borra el TODO.
  · Ábrela con Live Server: con doble clic (file://) los módulos no cargan.
  · Hasta que hagas el ejercicio 1, la consola dice «Pedido is not defined»: es lo primero que arreglas.
*/

// ============================================================
// Ejercicio 1 · Módulos: lo que usa el controlador
// ============================================================

// TODO: en index.html, cambia el <script> por un módulo: type="module" (y quita defer).
// TODO: importa aquí lo que usa este archivo, una línea por módulo. Quita las // y ya está:
// import { crearBebida, anadirExtra } from "./bebidas.js";
// import { Pedido } from "./pedido.js";
// import { pintarPedido, pintarContador, anotar } from "./vista.js";

console.log("app.js cargado como módulo");


// ============================================================
// El pedido único (Singleton): pida quien lo pida, siempre el mismo (viene hecho)
// ============================================================

const pedido = Pedido.obtener();


// ============================================================
// Ejercicio 3 · Los observadores: las partes de la vista que se actualizan solas
// ============================================================

// TODO: suscribe al pedido las tres funciones de la vista, una por línea:
//       pedido.suscribir(pintarPedido);   y lo mismo con pintarContador y con anotar.
//       Ojo: se pasa la función, sin paréntesis.
// TODO: suscribe también tu observador firmar (y añádelo al import de vista.js de arriba).


// ============================================================
// Añadir una bebida: la fábrica y los decoradores (viene hecho)
// ============================================================

document.querySelector("#carta").addEventListener("submit", (e) => {
  e.preventDefault();
  const datos = new FormData(e.target);

  let bebida = crearBebida(datos.get("bebida"));         // la Factoría
  if (bebida === null) {
    return;
  }
  for (const extra of datos.getAll("extra")) {           // los Decoradores, uno sobre otro
    bebida = anadirExtra(bebida, extra);
  }

  pedido.anadir(bebida);                                 // el modelo avisa, y la vista se pinta sola
  console.log(`Añadida: ${bebida.nombre} (${bebida.precio().toFixed(2)} €)`);
});


// ============================================================
// Quitar y vaciar: el controlador solo toca el modelo (viene hecho)
// ============================================================

// Delegación: un solo manejador para los botones × de todas las líneas
document.querySelector("#lineas").addEventListener("click", (e) => {
  if (e.target.classList.contains("btn-close")) {
    pedido.quitar(Number(e.target.dataset.posicion));
    console.log("Quitada la línea", e.target.dataset.posicion);
  }
});

document.querySelector("#vaciar").addEventListener("click", () => {
  pedido.vaciar();
  console.log("Pedido vaciado");
});

// TODO (ejercicio 3): la primera pintura. Al final de todo, pedido.notificar();
//       para que los observadores enseñen el pedido vacío nada más abrir la página.
