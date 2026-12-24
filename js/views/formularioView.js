/**
 * @fileoverview Capa Vista del formulario unificado (`formulario.html`).
 * Única capa autorizada a leer o modificar los campos del formulario en el DOM.
 * No realiza peticiones HTTP ni lee parámetros de `window.location`.
 */

/**
 * Adapta el encabezado del formulario al modo edición y guarda el identificador
 * del recurso en el campo oculto `#usuario-id`.
 *
 * @param {number | string} id - Identificador del usuario que se va a editar.
 * @returns {void}
 */
export function establecerModoEdicion(id) {
  // TODO (Sprint 5 - Fase 2): Cambiar `textContent` de `#titulo-formulario` a "Editar usuario"
  // y asignar `String(id)` al `.value` de `#usuario-id`.
}

/**
 * Rellena los inputs del formulario con los datos de un usuario existente.
 * Recuerda que la ciudad llega anidada dentro de `usuario.address?.city`.
 *
 * @param {object} usuario - Objeto usuario recibido desde el servicio.
 * @returns {void}
 */
export function rellenarCamposFormulario(usuario) {
  // TODO (Sprint 5 - Fase 2): Volcar en `.value` los campos `#usuario-nombre`, `#usuario-username`,
  // `#usuario-email`, `#usuario-telefono` y `#usuario-ciudad` usando `?? ""` como respaldo.
}

/**
 * Lee el valor actual del campo oculto `#usuario-id`.
 * Devuelve una cadena vacía `""` cuando el formulario está en modo creación.
 *
 * @returns {string} Identificador almacenado sin espacios laterales.
 */
export function leerIdOculto() {
  // TODO (Sprint 5 - Fase 2): Devolver `document.getElementById("usuario-id").value.trim()`.
}

/**
 * Recoge y limpia (`.trim()`) los valores del formulario construyendo la estructura
 * de payload esperada por el endpoint `/users`.
 *
 * @returns {{ name: string, username: string, email: string, phone: string, address: { city: string } }}
 */
export function leerDatosFormulario() {
  // TODO (Sprint 5 - Fase 2): Leer `#usuario-nombre`, `#usuario-username`, `#usuario-email`,
  // `#usuario-telefono` y `#usuario-ciudad` devolviendo `{ name, username, email, phone, address: { city } }`.
}

/**
 * Actualiza el mensaje de estado accesible (`#estado-formulario`).
 *
 * @param {string} texto - Mensaje descriptivo del estado actual.
 * @returns {void}
 */
export function mostrarEstadoFormulario(texto) {
  // TODO (Sprint 5 - Fase 2): Actualizar `textContent` de `#estado-formulario`.
}

/**
 * Habilita o deshabilita todos los controles (`input` y `button`) dentro de
 * `#formulario-usuario` durante operaciones asíncronas de precarga o guardado.
 *
 * @param {boolean} bloqueado - `true` para bloquear controles; `false` para desbloquearlos.
 * @returns {void}
 */
export function bloquearFormulario(bloqueado) {
  // TODO (Sprint 5 - Fase 2): Recorrer `input, button` dentro de `#formulario-usuario`
  // y establecer `control.disabled = Boolean(bloqueado)`.
}
