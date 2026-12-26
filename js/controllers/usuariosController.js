/**
 * @fileoverview Controlador principal del listado de usuarios (`tabla.html` y `promesas.html`).
 * Coordina vistas y servicios sin realizar peticiones HTTP ni manipular directamente nodos del DOM.
 */
import { confirmar, informar } from "../views/alertasView.js";
import {
  mostrarMensaje,
  mostrarUsuarios,
  mostrarEstado,
  bloquearRecarga,
  bloquearAcciones,
  quitarUsuario,
} from "../views/usuariosView.js";
import { obtenerUsuarios, borrarUsuario } from "../services/usuariosService.js";

/**
 * Solicita el listado de usuarios y actualiza la tabla.
 *
 * @returns {Promise<void>}
 */
export async function cargarUsuarios() {
  mostrarMensaje("Cargando usuarios...");
  mostrarEstado("Petición en curso...");
  bloquearRecarga(true);
  console.log("1. Controlador: antes de pedir usuarios");
  try {
    const usuarios = await obtenerUsuarios();
    console.log("3. Controlador: usuarios recibidos", usuarios.length);
    mostrarUsuarios(usuarios);
    mostrarEstado("Usuarios cargados: " + usuarios.length);
  } catch (error) {
    console.error("Error al cargar usuarios:", error);
    mostrarMensaje("Error al cargar los usuarios.");
    mostrarEstado("La carga ha fallado. Revisad Console y Network.");
  } finally {
    bloquearRecarga(false);
  }
}

/**
 * Inicia la navegación hacia el formulario unificado en modo edición
 * pasando el identificador en la query string (`formulario.html?id=...`).
 *
 * Contrato técnico:
 * 1. Verificar que `id` sea un entero positivo seguro (`Number.isSafeInteger(id) && id > 0`).
 * 2. Redirigir a `formulario.html?id=${encodeURIComponent(id)}`.
 *
 * @param {number} id - Identificador del usuario seleccionado en la tabla.
 * @returns {void}
 */
export function prepararEdicion(id) {
  // TODO (Sprint 5 - Fase 3): Validar `id` y redirigir a `formulario.html?id=${encodeURIComponent(id)}`.
  if (Number.isSafeInteger(id) && id > 0) {
    window.location.href = `formulario.html?id=${encodeURIComponent(id)}`;
  } else {
    console.error("Identificador no válido para edición:", id);
  }
}

// Bandera de exclusión mutua para evitar borrados simultáneos.
let borrando = false;

/**
 * Orquesta la confirmación modal y el borrado de un usuario (`DELETE /users/{id}`).
 * Operativo desde el Sprint 4.
 *
 * @param {number} id - Identificador del usuario a eliminar.
 * @returns {Promise<void>}
 */
export async function confirmarYBorrar(id) {
  if (borrando) return;
  borrando = true;
  bloquearRecarga(true);
  bloquearAcciones(true);
  try {
    const aceptado = await confirmar(
      "¿Borrar este usuario?",
      "Se solicitará su eliminación (API de prueba).",
      "Sí, borrar",
    );
    if (!aceptado) return;
    await borrarUsuario(id);
    quitarUsuario(id);
  } catch (error) {
    console.error("Error en el borrado:", error);
    mostrarEstado("No se pudo completar el borrado: " + error.message);
    try {
      await informar("Error", error.message, "error");
    } catch (falloAlerta) {
      console.error(falloAlerta);
    }
    return;
  } finally {
    borrando = false;
    bloquearAcciones(false);
    bloquearRecarga(false);
  }

  try {
    await informar(
      "Borrado",
      "Eliminación simulada. Al recargar reaparecerá el usuario.",
      "success",
    );
  } catch (error) {
    console.error(error);
  }
}
