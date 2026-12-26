# Estrategia de carga de bibliotecas externas: CDN vs. Local

> **Instrucciones para el alumnado:** Completad cada apartado con vuestra propia argumentación técnica (sin copiar literalmente los apuntes). Guardad este archivo en la raíz de vuestra entrega como `decision-cdn-local.md`.

## 1. Carga mediante CDN (Content Delivery Network)

### Ventajas

    *Reduce tiempo de espera de la app cargando los ficheros externos*

### Desventajas y riesgos

    *la app depende de ciertos ficheros para su funcionamiento.*

## 2. Alojamiento en local (carpeta `/lib` o gestor de paquetes)

### Ventajas

     *no dependemos de ningun fichero externo.*

### Desventajas

- *hay que gestionarlo manualmente las bibliotecas. Aumentea el tamaño de la app.*

## 3. Decisión arquitectónica para el Panel de Usuarios

Para este proyecto hemos optado por cargar la biblioteca desde un CDN (jsDelivr) porque simplifica la configuración sin necesidad de descargar archivos en local, aunque en un entorno real de producción fijaríamos la versión exacta (@11.26.33) y aplicaríamos SRI y CSP para evitar que se ejecute código externo manipulado.

*(Añadid también qué medidas aplicaríais en un entorno real de producción: fijación de versión exacta, SRI y CSP).*
