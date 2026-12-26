# Especificación Técnica · Sprint 5: Edición y creación de usuarios (`GET/:id`, `POST` y `PUT`)

**Proyecto:** Panel de Usuarios (2.º DAW · Desarrollo Web en Entorno Cliente)  
**Rol:** Desarrollador/a incorporado/a al equipo Frontend  
**Rama / Base de partida:** Sprint 4 validado (`GET` listado, `Promise.all` y `DELETE` operativos)

---

## 1. Contexto del encargo y estado del repositorio

Te incorporas al equipo cuando la aplicación ya tiene operativas las vistas `tabla.html` y `promesas.html` con carga asíncrona y borrado confirmado mediante SweetAlert2.

Tu ticket de trabajo consiste en **desarrollar de principio a fin la funcionalidad de creación y edición de usuarios** utilizando una única vista de formulario (`formulario.html`), de manera que:
* Al pulsar **Nuevo usuario** (desde `tabla.html` o `promesas.html`), se abra `formulario.html` en **modo creación** y al guardar se envíe una petición **`POST /users`**.
* Al pulsar **Editar** en cualquier fila de la tabla, se navegue a `formulario.html?id={id}`, se precarguen los datos actuales del usuario mediante **`GET /users/{id}`** y al guardar se envíe una petición **`PUT /users/{id}`**.

### Qué ya está preparado por el equipo en el repositorio
* **Funcionalidad base estable:** `GET` y `DELETE` funcionan en `tabla.html` y `promesas.html`. No debes romper ninguna funcionalidad existente.
* **Maquetación y CSS listos:**
  * `tabla.html` y `promesas.html` ya incorporan el enlace `<a href="formulario.html" class="boton boton-primario">Nuevo usuario</a>`.
  * `formulario.html` ya cuenta con su estructura HTML5 accesible (`#formulario-usuario` con `novalidate`, campo oculto `#usuario-id`, inputs con `required`, `type="email"` y `minlength`, zona de estado `role="status"` y SweetAlert2 cargado antes del módulo).
  * `css/estilos.css` ya incluye todos los estilos del formulario y botones.
* **Contratos JSDoc definidos:** Todos los archivos y funciones que debes implementar ya están declarados con su firma exacta y documentación **JSDoc** detallando entradas, salidas, excepciones y responsabilidades.

---

## 2. Principios de arquitectura del equipo (obligatorios)

En las revisiones de código (*Code Review*) se verificará el cumplimiento estricto de estas reglas:

1. **Separación de responsabilidades por capas (SoC / SRP):**
   * **Configuración (`js/config/api.js`):** Única fuente de verdad para las URLs base de la API.
   * **Servicios (`js/services/*.js`):** Encapsulan `fetch`, cabeceras HTTP (`Content-Type: application/json`), serialización (`JSON.stringify`) y validación de códigos de estado y tipos de datos. **Prohibido** acceder a `document`, `window.location` o importar vistas (`alertasView.js`, `formularioView.js`).
   * **Vistas (`js/views/*.js`):** Única capa autorizada a leer o modificar el DOM (`getElementById`, `.value`, `.textContent`, `.disabled`) y a invocar `globalThis.Swal`. **Prohibido** llamar a `fetch`, leer `URLSearchParams` o conocer URLs de la API.
   * **Controladores (`js/controllers/*.js`):** Orquestan el flujo de negocio, la navegación (`URLSearchParams`, `window.location.href`), los bloqueos de interfaz, la prevención de doble disparo y el manejo de errores (`try / catch / finally`). **Prohibido** usar `fetch` directamente o manipular nodos del DOM sin pasar por una vista.
   * **Puntos de entrada (`js/main-*.js`):** Conectan los eventos iniciales del DOM con los controladores **una sola vez** al cargar el documento.
2. **Seguridad frente a XSS:**
   * Toda inserción de datos en el DOM usa `.textContent` o `.value` (nunca `innerHTML`).
   * Los diálogos de SweetAlert2 usan siempre `text` (nunca `html`).
3. **Resiliencia y experiencia de usuario:**
   * Toda operación asíncrona bloquea los controles relevantes antes de iniciar y los desbloquea garantizadamente en `finally`.
   * Las banderas de estado (`borrando`, `guardando`) impiden peticiones duplicadas por doble clic o redes lentas.

---

## 3. Hoja de ruta de implementación (`TODO`)

Sigue este orden recomendado para construir y probar la funcionalidad de forma incremental:

### Fase 1 · Capa de servicios HTTP (`js/services/usuariosService.js`)
1. **`obtenerUsuarioPorId(id)`**
   * Valida `id` reutilizando el helper interno `validarId(id)`.
   * Llama a `solicitar(`${URL_USUARIOS}/${idValido}`)` y parsea `await respuesta.json()`.
   * Verifica que el resultado sea un objeto plano válido (`typeof usuario === "object" && usuario !== null && !Array.isArray(usuario)`).
2. **`crearUsuario(datosUsuario)`**
   * Ejecuta `solicitar(URL_USUARIOS, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(datosUsuario) })`.
   * Devuelve `respuesta.json()`.
3. **`actualizarUsuario(id, datosUsuario)`**
   * Valida `id` con `validarId(id)`.
   * Ejecuta `solicitar(`${URL_USUARIOS}/${idValido}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(datosUsuario) })`.
   * Devuelve `respuesta.json()`.

### Fase 2 · Vista del formulario (`js/views/formularioView.js`)
4. **`establecerModoEdicion(id)`**
   * Cambia `textContent` de `#titulo-formulario` a `"Editar usuario"` y asigna `String(id)` a `#usuario-id`.
5. **`rellenarCamposFormulario(usuario)`**
   * Rellena `#usuario-nombre`, `#usuario-username`, `#usuario-email`, `#usuario-telefono` y `#usuario-ciudad` (recuerda que la ciudad llega anidada en `usuario.address?.city ?? ""`).
6. **`leerIdOculto()` y `leerDatosFormulario()`**
   * `leerIdOculto()` devuelve `document.getElementById("usuario-id").value.trim()`.
   * `leerDatosFormulario()` recoge los valores recortados (`.trim()`) y construye la estructura esperada por la API: `{ name, username, email, phone, address: { city } }`.
7. **`mostrarEstadoFormulario(texto)` y `bloquearFormulario(bloqueado)`**
   * Actualiza `#estado-formulario` y habilita/deshabilita todos los `input, button` dentro de `#formulario-usuario`.

### Fase 3 · Navegación desde el listado (`js/views/usuariosView.js` y `js/controllers/usuariosController.js`)
8. **`js/controllers/usuariosController.js` → `prepararEdicion(id)`**
   * Valida que `id` sea un entero positivo seguro (`Number.isSafeInteger(id) && id > 0`) y redirige a `formulario.html?id=${encodeURIComponent(id)}`.
9. **`js/views/usuariosView.js` → `pintarFilaUsuario(usuario)` y `bloquearAcciones(bloqueado)`**
   * Habilita el botón **Editar** en `pintarFilaUsuario` (elimina el bloqueo provisional de la sesión 4).
   * Actualiza `bloquearAcciones(bloqueado)` para que bloquee/desbloquee **tanto `button.btn-borrar` como `button.btn-editar`** durante una operación de borrado.

### Fase 4 · Controlador y arranque del formulario (`js/controllers/formularioController.js` y `js/main-formulario.js`)
10. **`precargarSiEdicion()`**
    * Lee `id` desde `new URLSearchParams(window.location.search).get("id")`.
    * Si no existe `id`, actualiza el mensaje de estado para modo creación y retorna sin hacer peticiones `GET`.
    * Si existe `id`, activa `establecerModoEdicion(id)`, bloquea el formulario, solicita `await obtenerUsuarioPorId(id)` y vuelca los datos con `rellenarCamposFormulario(usuario)`.
    * En `catch` (ej. `404` por ID inexistente o caída de red), muestra alerta modal con `await informar("Error", ..., "error")` y redirige a `"tabla.html"`. Desbloquea siempre en `finally`.
11. **`manejarEnvioFormulario(evento)`**
    * Ejecuta `evento.preventDefault()` y comprueba la bandera `guardando`.
    * Valida el formulario con la API HTML5 (`formulario.checkValidity()` / `formulario.reportValidity()`).
    * Lee `id = leerIdOculto()` y `datosUsuario = leerDatosFormulario()`. Determina `esEdicion = id !== ""`.
    * Bloquea el formulario, ejecuta `actualizarUsuario(id, datosUsuario)` o `crearUsuario(datosUsuario)`, muestra la alerta `"success"` con `await informar(...)` y redirige a `"tabla.html"`.
    * Gestiona errores en `catch` y libera `guardando` + controles en `finally`.
12. **`js/main-formulario.js`**
    * Registra el listener `submit` en `#formulario-usuario` apuntando a `manejarEnvioFormulario` e invoca `precargarSiEdicion()`.

---

## 4. Criterios de aceptación (Matriz de pruebas en DevTools)

Antes de dar por terminado el encargo, verifica todos estos escenarios con **DevTools (`F12`)** abierto:

| Escenario                        | Acción de prueba                                                                   | Resultado esperado                                                                                                                                                      |
| :------------------------------- | :--------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1. Navegación a edición**      | Pulsar **Editar** en el usuario `id=3` desde `tabla.html` o `promesas.html`.       | Navega a `formulario.html?id=3`.                                                                                                                                        |
| **2. Precarga (`GET /:id`)**     | Observar **Network → Fetch/XHR** al abrir `formulario.html?id=3`.                  | Petición `GET /users/3` (`200 OK`). El título cambia a *"Editar usuario"*, `#usuario-id` vale `"3"` y la ciudad muestra `"McKenziehaven"`.                              |
| **3. Modo creación**             | Pulsar **Nuevo usuario** desde `tabla.html` (`formulario.html` sin `?id`).         | No se lanza ninguna petición `GET`. El título es *"Nuevo usuario"* y los campos están vacíos.                                                                           |
| **4. Validación HTML5**          | Dejar el email vacío o escribir `usuario-sin-arroba` y pulsar **Guardar usuario**. | Aparece el aviso nativo del navegador sin enviar ninguna petición HTTP.                                                                                                 |
| **5. Alta (`POST`)**             | Rellenar todos los campos en modo creación y pulsar **Guardar usuario**.           | En **Network**: petición `POST /users` (`201 Created`), cabecera `Content-Type: application/json`, Payload con `address.city`, alerta de éxito y vuelta a `tabla.html`. |
| **6. Edición (`PUT`)**           | Editar el usuario `id=3`, cambiar su nombre y pulsar **Guardar usuario**.          | En **Network**: petición `PUT /users/3` (`200 OK`) con el JSON actualizado en Payload, alerta de éxito y vuelta a `tabla.html`.                                         |
| **7. ID inexistente (`404`)**    | Abrir manualmente `formulario.html?id=999`.                                        | `GET /users/999` devuelve `404`, aparece alerta de error y redirige automáticamente a `tabla.html`.                                                                     |
| **8. Fallo de red / doble clic** | Activar *Offline* al guardar o usar *Slow 4G* haciendo clic repetido en *Guardar*. | En *Offline* informa del error y desbloquea inputs; en *Slow 4G* se envía **una única** petición HTTP.                                                                  |
| **9. Regresión Sprint 4**        | Probar **Borrar** y **Volver a cargar** en `tabla.html` y `promesas.html`.         | El borrado sigue funcionando sin errores y durante el borrado también se bloquean los botones *Editar*.                                                                 |

---

## 5. Control de autoría y entrega del encargo

Junto con tu código completado (y el documento `decision-cdn-local.md` basado en `PLANTILLA_CDN_VS_LOCAL.md`), responde brevemente a estas cuestiones técnicas basándote en tus observaciones en DevTools:

1. **Inspección de red (`Network` → `Headers` y `Payload`):**
   * Al guardar cambios sobre el usuario `id = 3` en `formulario.html?id=3`, ¿qué método HTTP, URL exacta, código de estado y cabecera `Content-Type` se envían? ¿Cómo aparece estructurado el campo ciudad dentro del `Payload`?
   * **Respuesta:** *Se usa el metodo PUT. URL -> `https://typicode.com` y codigo 200 - ok. Cabecera -> Content-Type: application/json. El campo ciudad parace anidada como propiedad dentro del objeto address.*

1. **Reutilización de formulario (`Elements` / `Sources`):**
   * ¿Qué papel cumple `<input type="hidden" id="usuario-id">` para que `manejarEnvioFormulario` distinga entre una operación de alta (`POST`) y una de actualización (`PUT`)?
   * **Respuesta:** *Es un campo oculot que se rellena con id al modifica o se queda vacio al crear. Con el comprobamos si mostramos editar o crear usuario.*

2. **Arquitectura y validación HTML5:**
   * ¿Por qué `formulario.html` incluye el atributo `novalidate` en `<form>` mientras que `formularioController.js` invoca `formulario.checkValidity()` y `formulario.reportValidity()` antes de llamar al servicio?
   * **Respuesta:** *novalidate desactiva la validacion para el envio y el reportValidity() para restricciones y alertas accesibles pero sin deterne la ejecucion.*
