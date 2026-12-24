/**
 * @fileoverview Punto de entrada de `promesas.html`.
 * Comparte la misma vista y acciones CRUD que `tabla.html` usando el controlador concurrente.
 */
import { escucharAcciones } from "./views/usuariosView.js";
import { confirmarYBorrar, prepararEdicion } from "./controllers/usuariosController.js";
import { cargarPanelCompleto } from "./controllers/promesasController.js";

escucharAcciones(confirmarYBorrar, prepararEdicion); // Se registra una única vez.
document.getElementById("boton-recargar").addEventListener("click", cargarPanelCompleto);
cargarPanelCompleto();
console.log("2. main-s2: JavaScript continúa sin esperar a las dos respuestas");
