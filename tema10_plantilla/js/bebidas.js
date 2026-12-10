/*
  Tarea 10 · DWEC · [Tu nombre y apellidos]
  bebidas.js: la FACTORÍA y los DECORADORES (parte del modelo).

  Las clases no se exportan: fuera de este módulo nadie hace new Cafe().
  Quien quiera una bebida se la pide a la fábrica, crearBebida("cafe").
  Escribe tu código donde pone TODO y, cuando termines, borra el TODO.
*/

// ============================================================
// Las bebidas y su fábrica (vienen hechas)
// ============================================================

class Cafe {
  constructor() {
    this.nombre = "Café";
  }

  precio() {
    return 1.2;
  }
}

class Te {
  constructor() {
    this.nombre = "Té";
  }

  precio() {
    return 1;
  }
}

class Chocolate {
  constructor() {
    this.nombre = "Chocolate";
  }

  precio() {
    return 1.5;
  }
}

// TODO (ejercicio 2): tu bebida especial. Copia la clase Cafe y cámbiale tres cosas:
//   · el nombre de la clase: Especial;
//   · this.nombre: "Especial [tu nombre]", por ejemplo "Especial Lucía";
//   · el precio: 1 € más 0,10 € por cada letra de tu primer nombre. Lucía tiene 5 letras: return 1.5;


// La Factoría: recibe el tipo como texto (el value de la carta) y devuelve la bebida.
// Quien la llama no conoce las clases.
export function crearBebida(tipo) {
  switch (tipo) {
    case "cafe":
      return new Cafe();
    case "te":
      return new Te();
    case "chocolate":
      return new Chocolate();
    // TODO (ejercicio 2): case "especial": que devuelva tu bebida especial, como los de arriba.
    default:
      console.error(`crearBebida: no tenemos «${tipo}» en la carta`);
      return null;
  }
}


// ============================================================
// Los decoradores
// Cada uno envuelve una bebida y devuelve otra con el mismo aspecto (nombre y precio()),
// pero con algo más. Como devuelven lo mismo que reciben, se pueden encadenar.
// ============================================================

export function conLeche(bebida) {
  return {
    nombre: `${bebida.nombre} con leche`,
    precio() {
      return bebida.precio() + 0.2;            // el precio de la bebida envuelta, más el extra
    }
  };
}

export function conAzucar(bebida) {
  return {
    nombre: `${bebida.nombre} con azúcar`,
    precio() {
      return bebida.precio() + 0.1;
    }
  };
}

export function conNata(bebida) {
  return {
    nombre: `${bebida.nombre} con nata`,
    precio() {
      return bebida.precio() + 0.4;
    }
  };
}

// TODO (ejercicio 2): tu extra. Elige uno que no esté en la carta (canela, hielo, caramelo, menta…)
//   y copia conLeche cambiando tres cosas: el nombre de la función (conCanela, conHielo…),
//   el texto que se añade al nombre (" con canela") y lo que suma al precio (como mucho, 0,50 €).


// Aplica el decorador de un extra por su nombre (el value de la casilla de la carta)
export function anadirExtra(bebida, extra) {
  // TODO (ejercicio 2): añade tu extra al objeto, como los otros tres: canela: conCanela
  const DECORADORES = { leche: conLeche, azucar: conAzucar, nata: conNata };
  return DECORADORES[extra](bebida);
}
