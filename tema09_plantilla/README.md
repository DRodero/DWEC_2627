# Tarea 9 · Laboratorio de eventos

**Autor:** [Tu nombre y apellidos] · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

> **Plantilla de la tarea 9.** Cómo usarla:
>
> 1. Copia esta carpeta en tu repositorio de DWEC y cámbiale el nombre a `tema09`.
> 2. `index.html` ya está maquetado: una card por ejercicio. No cambies los `id` ni el `onclick` del primer botón.
> 3. `js/app.js` trae hechas las funciones que pintan (`anotar1()`, `anotar3()`, `actualizarTotal()`…), `guardarCookie()` y la expresión del DNI como modelo. El resto, con `TODO`.
> 4. Los eventos, con `addEventListener`. Flechas en los callbacks y, dentro de ellos, `e.target` o `e.currentTarget` en vez de `this`. Nada de `alert()`.
> 5. Ábrela siempre con Live Server: con doble clic (`file://`) las cookies del ejercicio 6 no se guardan.
> 6. Sustituye las imágenes de `capturas/` por las tuyas, **con el mismo nombre**.
> 7. Todo lo que va entre [corchetes] es un hueco: cámbialo por lo tuyo. Al terminar, borra este aviso.

[Una o dos líneas: qué hay en esta carpeta y cómo se ve. Por ejemplo: abrir la carpeta en VS Code, pulsar **Go Live** y probarla con la consola abierta (F12).]

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="La página recién cargada con mi nombre en la navbar" width="600">

[Qué se ve nada más cargar: tu nombre, las seis cards y el ejercicio 6 sin preferencias guardadas.]

### b) Ejercicios 1 y 2: formas de enganchar un evento y teclado

<img src="capturas/b-ej1-ej2.png" alt="El registro de los cuatro botones y las teclas pulsadas" width="600">

[El registro después de pulsar los cuatro botones (y «Solo una vez» dos veces) y una tecla con Mayús. ¿Por qué con `.onclick` sale una línea y con `addEventListener` dos? ¿Qué diferencia hay entre `e.key` y `e.code`? ¿Qué hace `preventDefault()` en la casilla de las cifras?]

### c) Ejercicios 3 y 4: captura, burbujeo y delegación

<img src="capturas/c-ej3-ej4.png" alt="El orden de los manejadores al pulsar en interior y la lista de ideas" width="600">

[Un clic en «interior» con la captura y «Parar en medio» activados, y la lista con alguna idea nueva tachada. Explica el orden de las líneas, la diferencia entre `target` y `currentTarget`, y por qué las ideas nuevas responden sin haberles puesto ningún manejador.]

### d) Ejercicio 5: expresiones regulares

<img src="capturas/d-ej5-regex.png" alt="Los cinco campos comprobados y el texto con los teléfonos ocultos" width="600">

[Los cinco campos, con al menos dos correctos y dos incorrectos, y el texto con los teléfonos ocultos. Por qué falla cada uno de los incorrectos, para qué sirven `^` y `$`, y qué pasa si quitas la `g` al ocultar los teléfonos.]

### e) Ejercicio 6: preferencias en cookies

<img src="capturas/e-ej6-cookies.png" alt="La página en tema oscuro con el saludo leído de las cookies" width="600">

[Después de guardar tu nombre con el tema oscuro y recargar la página. Qué hay en `document.cookie`, qué significa cada atributo de las cookies que guardas y cómo se borran.]

## Reflexión

[De 5 a 8 líneas: ¿qué tiene que ver el burbujeo con la delegación y qué ganas con ella? ¿Por qué comprobar un formato con una expresión regular en el navegador no basta? ¿Qué guardarías en una cookie y qué no guardarías nunca?]

## Fuentes

- [Título de la página](https://enlace-a-la-fuente)

## Uso de IA

[Si has usado IA: qué herramienta, para qué y qué hiciste después con su respuesta. Si no la has usado, borra este apartado.]
