/**
 * @fileoverview Controlador del formulario unificado (`formulario.html`).
 * Orquesta la detección de modo (creación vs. edición mediante `URLSearchParams`),
 * la precarga asíncrona (`GET /users/{id}`) y el envío (`POST /users` o `PUT /users/{id}`).
 */
import {
  obtenerUsuarioPorId,
  crearUsuario,
  actualizarUsuario,
} from "../services/usuariosService.js";
import { informar } from "../views/alertasView.js";
import {
  establecerModoEdicion,
  rellenarCamposFormulario,
  leerIdOculto,
  leerDatosFormulario,
  bloquearFormulario,
  mostrarEstadoFormulario,
} from "../views/formularioView.js";

/**
 * Comprueba si la URL contiene el parámetro `?id=...` al abrir `formulario.html`.
 * En caso afirmativo, activa el modo edición y precarga los datos actuales del usuario.
 *
 * Flujo esperado:
 * 1. Leer `id` mediante `new URLSearchParams(window.location.search).get("id")`.
 * 2. Si no existe `id`, actualizar el estado con `mostrarEstadoFormulario(...)` y retornar
 *    sin realizar ninguna petición HTTP.
 * 3. Si existe `id`:
 *    - Invocar `establecerModoEdicion(id)`, actualizar el estado y bloquear el formulario.
 *    - Dentro de `try`, solicitar `await obtenerUsuarioPorId(id)` y volcar los datos con
 *      `rellenarCamposFormulario(usuario)`.
 *    - En `catch`, registrar el error, mostrar alerta modal con `await informar("Error", ..., "error")`
 *      y redirigir de vuelta a `"tabla.html"`.
 *    - En `finally`, desbloquear el formulario con `bloquearFormulario(false)`.
 *
 * @returns {Promise<void>}
 */
export async function precargarSiEdicion() {
  // TODO (Sprint 5 - Fase 4): Implementar la detección de `?id` y precarga del usuario.
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  if (!id) {
    mostrarEstadoFormulario("Modo creación: no se ha proporcionado un ID.");
    return;
  }

  establecerModoEdicion(id);
  mostrarEstadoFormulario("Modo edición: cargando datos del usuario...");
  bloquearFormulario(true);

  try {
    const usuario = await obtenerUsuarioPorId(id);
    rellenarCamposFormulario(usuario);
    mostrarEstadoFormulario("Datos del usuario cargados correctamente.");
  } catch (error) {
    console.error("Error al precargar el usuario:", error);
    await informar(
      "Error",
      "No se pudo cargar la información del usuario. Redirigiendo a la tabla.",
      "error",
    );
    volverAlListado();
  } finally {
    bloquearFormulario(false);
  }
}

// Bandera de exclusión mutua para impedir envíos duplicados mientras esperamos respuesta HTTP.
let guardando = false;

/**
 * Gestiona el envío (`submit`) del formulario unificado, ejecutando alta (`POST`)
 * o actualización (`PUT`) según exista un identificador en el campo oculto `#usuario-id`.
 *
 * Flujo esperado:
 * 1. Llamar a `evento.preventDefault()` y salir inmediatamente si `guardando` es `true`.
 * 2. Validar los controles HTML5 del formulario (`const formulario = evento.currentTarget;`):
 *    si `!formulario.checkValidity()`, invocar `formulario.reportValidity()` y retornar.
 * 3. Leer `id = leerIdOculto()` y `datosUsuario = leerDatosFormulario()`.
 *    Determinar `esEdicion = id !== ""`.
 * 4. Activar `guardando = true`, bloquear el formulario (`bloquearFormulario(true)`)
 *    y actualizar el mensaje de estado.
 * 5. Dentro de `try`:
 *    - Llamar a `actualizarUsuario(id, datosUsuario)` si `esEdicion` es `true`,
 *      o a `crearUsuario(datosUsuario)` en caso contrario.
 *    - Mostrar diálogo modal de éxito con `await informar(..., ..., "success")`.
 *    - Redirigir al listado (`window.location.href = "tabla.html"`).
 * 6. En `catch`, registrar el error, actualizar estado y notificar con `await informar("Error", ..., "error")`.
 * 7. En `finally`, restablecer `guardando = false` y desbloquear el formulario.
 *
 * @param {SubmitEvent} evento - Evento de envío del formulario.
 * @returns {Promise<void>}
 */
export async function manejarEnvioFormulario(evento) {
  // TODO (Sprint 5 - Fase 4): Implementar validación HTML5, envío condicional POST/PUT y feedback.
  evento.preventDefault();

  if (guardando) return;

  const formulario = evento.currentTarget;
  if (!formulario.checkValidity()) {
    formulario.reportValidity();
    return;
  }

  const id = leerIdOculto();
  const datosUsuario = leerDatosFormulario();
  const esEdicion = id !== "";

  guardando = true;
  bloquearFormulario(true);
  mostrarEstadoFormulario(
    esEdicion ? "Guardando cambios..." : "Creando nuevo usuario...",
  );

  try {
    if (esEdicion) {
      await actualizarUsuario(id, datosUsuario);
      await informar("Éxito", "Usuario actualizado correctamente.", "success");
    } else {
      await crearUsuario(datosUsuario);
      await informar("Éxito", "Usuario creado correctamente.", "success");
    }
    volverAlListado();
  } catch (error) {
    console.error("Error al guardar el usuario:", error);
    mostrarEstadoFormulario(
      "No se pudo completar la operación: " + error.message,
    );
    await informar(
      "Error",
      "No se pudo completar la operación: " + error.message,
      "error",
    );
  } finally {
    guardando = false;
    bloquearFormulario(false);
  }
}

/**
 * Redirige al usuario de vuelta a la vista de listado desde la que accedió al formulario
 * (`promesas.html` o `tabla.html`), comprobando el parámetro `?origen=promesas` en la URL
 * o, en su defecto, la cabecera `document.referrer`.
 *
 * @returns {void}
 */
function volverAlListado() {
  const origen = new URLSearchParams(window.location.search).get("origen");
  if (origen === "promesas" || document.referrer.includes("promesas.html")) {
    window.location.href = "promesas.html";
  } else {
    window.location.href = "tabla.html";
  }
}
