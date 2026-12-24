/**
 * @fileoverview Servicio de publicaciones: encapsula el acceso al recurso `/posts`.
 * Mantiene el principio de responsabilidad única (SRP) separado de `usuariosService.js`.
 */
import { URL_PUBLICACIONES } from "../config/api.js";
import { obtenerJson } from "./apiService.js";

/**
 * Obtiene el listado acotado de publicaciones recientes.
 *
 * @returns {Promise<Array<object>>} Lista de publicaciones.
 */
export function obtenerPublicaciones() {
  return obtenerJson(URL_PUBLICACIONES);
}
