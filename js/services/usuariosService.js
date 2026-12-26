/**
 * @fileoverview Servicio de dominio para el recurso `/users`.
 * Encapsula la comunicación HTTP y validación de contratos sin conocer el DOM.
 */
import { URL_USUARIOS } from "../config/api.js";
import { obtenerJson, solicitar } from "./apiService.js";

/**
 * Valida que un identificador de usuario sea un entero positivo seguro.
 * Acepta tanto valores numéricos como cadenas numéricas procedentes de `URLSearchParams`
 * o atributos `data-id`.
 *
 * @param {number | string} id - Identificador recibido.
 * @returns {number} Identificador normalizado como entero positivo seguro.
 * @throws {Error} Si `id` no es un entero positivo válido.
 */
function validarId(id) {
  const numero = Number(id);
  if (!Number.isSafeInteger(numero) || numero <= 0) {
    throw new Error("Identificador de usuario no válido.");
  }
  return numero;
}

/**
 * Obtiene el listado completo de usuarios (`GET /users`).
 *
 * @returns {Promise<Array<object>>} Colección de usuarios.
 */
export function obtenerUsuarios() {
  return obtenerJson(URL_USUARIOS);
}

/**
 * Obtiene el detalle de un único usuario por su identificador (`GET /users/{id}`).
 *
 * Contrato técnico:
 * 1. Validar el identificador invocando `validarId(id)`.
 * 2. Realizar la petición mediante `solicitar(`${URL_USUARIOS}/${idValido}`)`.
 * 3. Parsear la respuesta JSON (`await respuesta.json()`) y comprobar que sea un
 *    objeto plano no nulo (`typeof usuario === "object" && usuario !== null && !Array.isArray(usuario)`).
 *
 * @param {number | string} id - Identificador del usuario a consultar.
 * @returns {Promise<object>} Objeto con los datos del usuario.
 * @throws {Error} Si el `id` no es válido, la API responde con error (ej. 404) o el JSON no es un objeto.
 */
export async function obtenerUsuarioPorId(id) {
  // TODO (Sprint 5 - Fase 1): Implementar consulta individual GET /users/{id}.

  const idValido = validarId(id);
  const respuesta = await solicitar(`${URL_USUARIOS}/${idValido}`);

  const usuario = await respuesta.json();

  if (
    typeof usuario !== "object" ||
    usuario === null ||
    Array.isArray(usuario)
  ) {
    throw new Error("Formato de usuario válido.");
  }

  return usuario;
}

/**
 * Crea un nuevo usuario en el servidor (`POST /users`).
 *
 * Contrato técnico:
 * 1. Invocar `solicitar(URL_USUARIOS, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(datosUsuario) })`.
 * 2. Devolver `respuesta.json()`.
 * 3. No manipular el DOM ni mostrar alertas desde el servicio.
 *
 * @param {object} datosUsuario - Datos del nuevo usuario (`name`, `username`, `email`, `phone`, `address`).
 * @returns {Promise<object>} Recurso creado devuelto por el servidor.
 * @throws {Error} Si falla la red o el servidor responde con estado no satisfactorio.
 */
export async function crearUsuario(datosUsuario) {
  // TODO (Sprint 5 - Fase 1): Implementar creación de usuario mediante HTTP POST.
  const respuesta = await solicitar(URL_USUARIOS, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datosUsuario),
  });
  return respuesta.json();
}

/**
 * Actualiza íntegramente un usuario existente (`PUT /users/{id}`).
 *
 * Contrato técnico:
 * 1. Validar el identificador mediante `validarId(id)`.
 * 2. Invocar `solicitar(`${URL_USUARIOS}/${idValido}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(datosUsuario) })`.
 * 3. Devolver `respuesta.json()`.
 *
 * @param {number | string} id - Identificador del usuario a modificar.
 * @param {object} datosUsuario - Datos actualizados del usuario.
 * @returns {Promise<object>} Recurso actualizado devuelto por el servidor.
 * @throws {Error} Si el `id` no es válido o falla la petición HTTP.
 */
export async function actualizarUsuario(id, datosUsuario) {
  // TODO (Sprint 5 - Fase 1): Implementar actualización de usuario mediante HTTP PUT.
  const idValido = validarId(id);
  const respuesta = await solicitar(`${URL_USUARIOS}/${idValido}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datosUsuario),
  });
  return respuesta.json();
}

/**
 * Elimina un usuario del servidor (`DELETE /users/{id}`).
 * Funcionalidad operativa desde el Sprint 4.
 *
 * @param {number | string} id - Identificador del usuario a eliminar.
 * @returns {Promise<void>} Promesa resuelta si el servidor responde con estado 2xx.
 */
export async function borrarUsuario(id) {
  const idValido = validarId(id);
  await solicitar(`${URL_USUARIOS}/${idValido}`, { method: "DELETE" });
}
