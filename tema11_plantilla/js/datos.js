// Datos del tablón: los usan las dos versiones (vanilla.js y app.js). No hace falta tocarlos.

// Los avisos de partida
const AVISOS = [
  {
    id: 1,
    titulo: "Examen del segundo trimestre",
    categoria: "Examen",
    texto: "El jueves que viene, a las 16:00, en el aula 3. Entran los temas 9 a 11.",
  },
  {
    id: 2,
    titulo: "Cambio de aula el lunes",
    categoria: "Clase",
    texto: "La clase del lunes es en el aula 2: en la 3 están montando los equipos nuevos.",
  },
  {
    id: 3,
    titulo: "Visita al Parque de las Ciencias",
    categoria: "Excursión",
    texto: "Salimos a las 9:00 desde la puerta del centro. Trae la autorización firmada.",
  },
  {
    id: 4,
    titulo: "Tutoría de la tarea 10",
    categoria: "Clase",
    texto: "El miércoles, al final de la clase, resolvemos dudas de la cafetería con patrones.",
  },
  {
    id: 5,
    titulo: "Defensa de la tarea 11 con Vigía",
    categoria: "Examen",
    texto: "Cincuenta minutos, con el portátil cargado y el correo de Davante a mano.",
  },
];

// La clase de Bootstrap de la etiqueta de cada categoría
const COLORES = {
  Clase: "text-bg-primary",
  Examen: "text-bg-danger",
  Excursión: "text-bg-success",
};
