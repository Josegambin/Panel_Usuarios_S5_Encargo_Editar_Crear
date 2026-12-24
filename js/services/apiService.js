/**
 * @fileoverview Cliente HTTP genérico basado en Fetch API.
 * No tiene conocimiento del DOM ni de bibliotecas de interfaz (SweetAlert2).
 */

/**
 * Ejecuta una petición HTTP y valida que el código de estado sea 2xx (`respuesta.ok`).
 * Devuelve el objeto `Response` sin consumir su cuerpo para soportar tanto respuestas
 * JSON (`GET`, `POST`, `PUT`) como respuestas sin contenido (`DELETE` / `204 No Content`).
 *
 * @param {string} url - URL absoluta del recurso.
 * @param {RequestInit} [opciones={}] - Configuración de `fetch` (method, headers, body...).
 * @returns {Promise<Response>} Respuesta HTTP satisfactoria.
 * @throws {Error} Si falla la red o si `respuesta.ok` es `false`.
 */
export async function solicitar(url, opciones = {}) {
  console.log("Servicio:", opciones.method ?? "GET", url);
  const respuesta = await fetch(url, opciones);
  console.log("Servicio: HTTP", respuesta.status, url);
  // fetch() no rechaza automáticamente ante códigos HTTP 404 o 500.
  if (!respuesta.ok) {
    throw new Error("HTTP " + respuesta.status + " en " + url);
  }
  return respuesta;
}

/**
 * Obtiene un recurso JSON mediante GET y garantiza que el resultado sea un array.
 *
 * @param {string} url - Endpoint que devuelve una colección JSON.
 * @returns {Promise<Array<unknown>>} Colección de elementos validada.
 * @throws {Error} Si falla la petición HTTP o el cuerpo devuelto no es un array.
 */
export async function obtenerJson(url) {
  const respuesta = await solicitar(url);
  const datos = await respuesta.json();
  if (!Array.isArray(datos)) {
    throw new Error("La API no devolvió un array: " + url);
  }
  return datos;
}
