/**
 * @fileoverview Capa Vista del listado de usuarios (`tabla.html` y `promesas.html`).
 * Responsabilidad única: construir y actualizar nodos del DOM de forma segura (sin `innerHTML`)
 * y delegar eventos de usuario entregando únicamente datos primitivos (`id`) al controlador.
 */

import { prepararEdicion } from "../controllers/usuariosController.js";

function crearCelda(fila, contenido) {
  const celda = document.createElement("td");
  celda.textContent = contenido ?? ""; // Datos externos siempre como TEXTO, nunca HTML.
  fila.appendChild(celda);
}

/**
 * Construye una fila `<tr>` con los datos de un usuario y sus botones de acción.
 *
 * @param {object} usuario - Objeto usuario procedente de la API.
 * @returns {HTMLTableRowElement} Fila lista para insertar en `#cuerpo-tabla`.
 */
export function pintarFilaUsuario(usuario) {
  const fila = document.createElement("tr");
  fila.dataset.id = String(usuario.id); // Identificador del recurso, no índice visual.
  crearCelda(fila, usuario.name);
  crearCelda(fila, usuario.username);
  crearCelda(fila, usuario.email);
  crearCelda(fila, usuario.phone);
  crearCelda(fila, usuario.address?.city ?? "Sin ciudad");

  const acciones = document.createElement("td");
  acciones.className = "celda-acciones";
  ["Editar", "Borrar"].forEach(function (texto) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className =
      texto === "Editar"
        ? "boton boton-secundario boton-pequeno btn-editar"
        : "boton boton-peligro boton-pequeno btn-borrar";
    boton.textContent = texto;
    boton.dataset.id = String(usuario.id);
    // TODO (Sprint 5 - Fase 3): Habilitar el botón "Editar" eliminando la siguiente línea
    // una vez implementada la navegación en `prepararEdicion(id)`.
    // boton.disabled = texto === "Editar";
    acciones.appendChild(boton);
  });
  fila.appendChild(acciones);
  return fila;
}

export function mostrarMensaje(mensaje) {
  const cuerpo = document.getElementById("cuerpo-tabla");
  cuerpo.replaceChildren();
  const fila = document.createElement("tr");
  const celda = document.createElement("td");
  celda.colSpan = 6;
  celda.textContent = mensaje;
  fila.appendChild(celda);
  cuerpo.appendChild(fila);
}

export function mostrarUsuarios(usuarios) {
  if (usuarios.length === 0) {
    mostrarMensaje("No hay usuarios disponibles.");
    return;
  }
  const cuerpo = document.getElementById("cuerpo-tabla");
  cuerpo.replaceChildren();
  usuarios.forEach(function (usuario) {
    cuerpo.appendChild(pintarFilaUsuario(usuario));
  });
}

export function mostrarEstado(texto) {
  document.getElementById("estado-carga").textContent = texto;
}

export function bloquearRecarga(bloqueado) {
  document.getElementById("boton-recargar").disabled = bloqueado;
}

/**
 * Registra un único listener delegado sobre `#cuerpo-tabla` (`<tbody>`) para atender
 * los clics sobre `button.btn-borrar` y `button.btn-editar`.
 *
 * @param {(id: number) => void} alBorrar - Callback del controlador para borrar.
 * @param {(id: number) => void} [alEditar] - Callback del controlador para editar.
 * @returns {void}
 */
export function escucharAcciones(alBorrar, alEditar) {
  const cuerpo = document.getElementById("cuerpo-tabla");
  cuerpo.addEventListener("click", function (evento) {
    const boton =
      evento.target instanceof Element
        ? evento.target.closest("button.btn-borrar, button.btn-editar")
        : null;
    if (!boton || !cuerpo.contains(boton) || boton.disabled) return;

    const id = Number(boton.dataset.id);
    if (!Number.isSafeInteger(id) || id <= 0) return;

    if (boton.classList.contains("btn-borrar")) {
      alBorrar(id);
    } else if (typeof alEditar === "function") {
      alEditar(id);
    }
  });
}

/**
 * Habilita o deshabilita los botones de acción de la tabla durante operaciones
 * asíncronas (por ejemplo, mientras se ejecuta un borrado).
 *
 * @param {boolean} bloqueado - `true` para deshabilitar botones; `false` para habilitarlos.
 * @returns {void}
 */
export function bloquearAcciones(bloqueado) {
  // TODO (Sprint 5 - Fase 3): Cuando "Editar" esté activo, incluir también
  // `#cuerpo-tabla button.btn-editar` en el selector para evitar navegar durante un DELETE.
  document
    .querySelectorAll(
      "#cuerpo-tabla button.btn-borrar, #cuerpo-tabla button.btn-editar",
    )
    .forEach(function (boton) {
      boton.disabled = Boolean(bloqueado);
    });
}

export function quitarUsuario(id) {
  const cuerpo = document.getElementById("cuerpo-tabla");
  const fila = cuerpo.querySelector(`tr[data-id="${id}"]`);
  if (fila) fila.remove();
  const total = cuerpo.querySelectorAll("tr[data-id]").length;
  if (total === 0) mostrarMensaje("No hay usuarios disponibles.");
  mostrarEstado("Usuarios visibles: " + total + ". Borrado simulado.");
}
