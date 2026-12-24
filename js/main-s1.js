/**
 * @fileoverview Punto de entrada de `tabla.html`.
 * `type="module"` difiere la ejecución hasta que el DOM está completamente analizado.
 */
import { escucharAcciones } from "./views/usuariosView.js";
import { cargarUsuarios, confirmarYBorrar, prepararEdicion } from "./controllers/usuariosController.js";

escucharAcciones(confirmarYBorrar, prepararEdicion); // Se registra una única vez.
document.getElementById("boton-recargar").addEventListener("click", cargarUsuarios);
cargarUsuarios();
console.log("2. main-s1: la petición sigue en curso (normalmente)");
