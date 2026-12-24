# Panel de Usuarios · Incorporación al equipo (Sprint 5: Edición y Creación)

Bienvenido/a al equipo de desarrollo del **Panel de Usuarios** (2.º DAW · Desarrollo Web en Entorno Cliente).

El equipo ya ha completado y validado las funcionalidades de:
- Listado de usuarios (`GET /users`) en `tabla.html`.
- Carga concurrente de usuarios y publicaciones (`Promise.all`) en `promesas.html`.
- Eliminación de usuarios con confirmación modal (`DELETE /users/{id}` + SweetAlert2) compartida por ambas vistas.

Tu primer encargo en el equipo consiste en **implementar el flujo completo de creación (`POST /users`) y edición (`GET /users/{id}` + `PUT /users/{id}`)** mediante un único formulario reutilizable (`formulario.html`), respetando estrictamente la arquitectura por capas del repositorio.

---

## Puesta en marcha en entorno local

Los módulos ES (`<script type="module">`) requieren servirse mediante protocolo HTTP (no funcionan abriendo el archivo directamente con `file://`):

1. Abre una terminal **dentro de esta carpeta** (`Panel_Usuarios_S5_Encargo_Editar_Crear`).
2. Inicia un servidor HTTP local:
   ```bash
   python -m http.server 8000
   ```
3. Abre en el navegador:
   - `http://localhost:8000/tabla.html` — Vista principal de usuarios.
   - `http://localhost:8000/promesas.html` — Vista concurrente de usuarios y publicaciones.
   - `http://localhost:8000/formulario.html` — Formulario unificado de alta y edición.

---

## Estructura del proyecto por capas

```text
Panel_Usuarios_S5_Encargo_Editar_Crear/
├── GUIA_DESARROLLO.md              # Especificación técnica del ticket, arquitectura y pruebas
├── PLANTILLA_CDN_VS_LOCAL.md       # Plantilla para el informe de decisión técnica CDN vs. Local
├── README.md                       # Guía rápida de arranque
├── tabla.html                      # Vista principal (listado + acciones CRUD)
├── promesas.html                   # Vista concurrente (Promise.all + acciones CRUD)
├── formulario.html                 # Formulario único para alta (POST) y edición (PUT)
├── css/
│   └── estilos.css                 # Hoja de estilos corporativa del panel y del formulario
└── js/
    ├── main-s1.js                  # Punto de entrada de tabla.html
    ├── main-s2.js                  # Punto de entrada de promesas.html
    ├── main-formulario.js          # Punto de entrada de formulario.html (COMPLETAR)
    ├── config/
    │   └── api.js                  # Centralización de endpoints de la API
    ├── services/
    │   ├── apiService.js           # Cliente HTTP base (fetch + validación de estado HTTP)
    │   ├── publicacionesService.js # Servicio de lectura de publicaciones
    │   └── usuariosService.js      # Servicio CRUD de usuarios (COMPLETAR GET/:id, POST, PUT)
    ├── views/
    │   ├── alertasView.js          # Adaptador de diálogos modales SweetAlert2
    │   ├── publicacionesView.js    # Renderizado DOM de publicaciones
    │   ├── usuariosView.js         # Renderizado DOM y delegación de eventos de tabla (COMPLETAR)
    │   └── formularioView.js       # Lectura/escritura DOM del formulario (COMPLETAR)
    ├── controllers/
    │   ├── promesasController.js   # Orquestación concurrente de panel completo
    │   ├── usuariosController.js   # Orquestación de listado, borrado y navegación a edición (COMPLETAR)
    │   └── formularioController.js # Orquestación de precarga y envío POST/PUT (COMPLETAR)
    └── utils/
        └── promesasLaboratorio.js  # Utilidades opcionales de consola para prácticas
```

## Siguiente paso
Lee detenidamente **`GUIA_DESARROLLO.md`** antes de escribir código. En ella encontrarás las reglas de arquitectura del equipo, la hoja de ruta por archivos con todos los `TODO` detallados y la matriz de verificación en DevTools.
