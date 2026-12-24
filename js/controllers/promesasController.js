/**
 * @fileoverview Controlador conjunto para `promesas.html`.
 * Mantiene la política atómica de carga concurrente con `Promise.all`.
 */
import { obtenerUsuarios } from "../services/usuariosService.js";
import { obtenerPublicaciones } from "../services/publicacionesService.js";
import { mostrarMensaje, mostrarUsuarios, mostrarEstado, bloquearRecarga } from "../views/usuariosView.js";
import { mostrarEstadoPublicaciones, mostrarPublicaciones, limpiarPublicaciones } from "../views/publicacionesView.js";

export async function cargarPanelCompleto() {
  mostrarMensaje("Cargando usuarios y publicaciones...");
  mostrarEstado("Esperando las dos peticiones...");
  mostrarEstadoPublicaciones("Cargando publicaciones...");
  limpiarPublicaciones();
  bloquearRecarga(true);
  console.log("1. Inicio: lanzamos dos peticiones");
  try {
    const [usuarios, publicaciones] = await Promise.all([
      obtenerUsuarios(),
      obtenerPublicaciones()
    ]);
    console.log("3. Las dos listas están disponibles", usuarios.length, publicaciones.length);
    mostrarUsuarios(usuarios);
    mostrarPublicaciones(publicaciones);
    mostrarEstado("Usuarios cargados: " + usuarios.length);
    mostrarEstadoPublicaciones("Publicaciones cargadas: " + publicaciones.length);
  } catch (error) {
    console.error("Falló la carga conjunta:", error);
    mostrarMensaje("Error al cargar el panel.");
    limpiarPublicaciones();
    mostrarEstado("No se pudo completar la carga conjunta.");
    mostrarEstadoPublicaciones("No se pudieron cargar las publicaciones.");
  } finally {
    bloquearRecarga(false);
  }
}
