/**
 * @fileoverview Punto de entrada de `formulario.html`.
 * Conecta el evento `submit` del formulario con el controlador e inicia la posible precarga.
 */
import {
  precargarSiEdicion,
  manejarEnvioFormulario,
} from "./controllers/formularioController.js";

// TODO (Sprint 5 - Fase 4):
// 1. Obtener `#formulario-usuario` y registrar el listener `submit` asociado a `manejarEnvioFormulario`.
// 2. Invocar `precargarSiEdicion()` para inicializar el modo creación o edición.

const formulario = document.getElementById("formulario-usuario");
if (formulario) {
  formulario.addEventListener("submit", manejarEnvioFormulario);
}

precargarSiEdicion();
