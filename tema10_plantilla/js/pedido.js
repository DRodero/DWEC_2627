/*
  Tarea 10 · DWEC · [Tu nombre y apellidos]
  pedido.js: el MODELO del pedido, con dos patrones:
  · SINGLETON: un solo pedido para toda la página, el que devuelve Pedido.obtener();
  · OBSERVADOR: quien quiera enterarse de los cambios se suscribe, y el pedido le avisa.
  El pedido no sabe nada de la página: en este archivo no hay ni un querySelector.
  Escribe tu código donde pone TODO y, cuando termines, borra el TODO.
*/

export class Pedido {

  // ============================================================
  // Singleton (viene hecho): pida quien lo pida, siempre el mismo pedido
  // ============================================================

  static instancia = null;                     // propiedad de la clase, no de cada pedido

  static obtener() {
    if (Pedido.instancia === null) {
      Pedido.instancia = new Pedido();         // solo la primera vez
    }
    return Pedido.instancia;
  }

  constructor() {
    this.bebidas = [];
    this.observadores = [];                    // las funciones a las que hay que avisar
  }


  // ============================================================
  // Ejercicio 3 · Observador
  // ============================================================

  suscribir(observador) {
    // TODO: guarda la función observador en el array this.observadores (con push).
  }

  notificar() {
    // TODO: llama a cada observador pasándole el pedido. Con forEach y una flecha:
    //       this.observadores.forEach((observador) => observador(this));
  }


  // Ya están hechos: los cambios del pedido. Cada uno avisa al terminar
  anadir(bebida) {
    this.bebidas.push(bebida);
    this.notificar();
  }

  quitar(posicion) {
    this.bebidas.splice(posicion, 1);
    this.notificar();
  }

  vaciar() {
    this.bebidas = [];
    this.notificar();
  }

  total() {
    return this.bebidas.reduce((suma, bebida) => suma + bebida.precio(), 0);
  }
}
