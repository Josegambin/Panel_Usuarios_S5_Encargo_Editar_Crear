/**
 * @fileoverview Adaptador de presentación para diálogos modales (SweetAlert2).
 * Aísla la dependencia externa `globalThis.Swal` del resto de la aplicación.
 */

function obtenerSwal() {
  if (typeof globalThis.Swal?.fire !== "function") {
    throw new Error("SweetAlert2 no está disponible");
  }
  return globalThis.Swal;
}

/**
 * Muestra un diálogo modal de confirmación con foco por defecto en cancelar.
 *
 * @param {string} titulo - Título del diálogo.
 * @param {string} texto - Descripción en texto plano (nunca HTML).
 * @param {string} accion - Etiqueta del botón de confirmación.
 * @returns {Promise<boolean>} `true` solo si el usuario confirma expresamente.
 */
export async function confirmar(titulo, texto, accion) {
  const resultado = await obtenerSwal().fire({
    title: titulo,
    text: texto,
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: accion,
    cancelButtonText: "Cancelar",
    focusCancel: true
  });
  return resultado.isConfirmed;
}

/**
 * Muestra una notificación modal informativa.
 *
 * @param {string} titulo - Título de la alerta.
 * @param {string} texto - Cuerpo del mensaje en texto plano.
 * @param {"success" | "error" | "warning" | "info" | "question"} icono - Icono visual.
 * @returns {Promise<unknown>} Promesa resuelta al cerrar el modal.
 */
export function informar(titulo, texto, icono) {
  return obtenerSwal().fire({ title: titulo, text: texto, icon: icono });
}
