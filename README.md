# VANTO

Sitio web estático para la tienda VANTO, con catálogo de pantalones de drill y cargo, detalle de productos y flujo de pedidos.

## Estructura

- `frontend/`: páginas, estilos, JavaScript e imágenes del sitio.
- `backend/Code.gs`: Google Apps Script que valida y registra los pedidos en Google Sheets.
- `docs/CONFIGURACION_PEDIDOS.md`: instrucciones para configurar la hoja, publicar el endpoint y probar los pedidos.

## Uso local

Abre `frontend/index.html` en un navegador para revisar el sitio. No requiere Node.js ni instalar dependencias.

Para probar el envío de pedidos, configura Google Sheets y Apps Script siguiendo [la guía de configuración](docs/CONFIGURACION_PEDIDOS.md), y publica el sitio en un alojamiento HTTPS estático.

## Configuración de pedidos

El frontend envía los pedidos al Web App de Apps Script y, cuando recibe confirmación, permite continuar por WhatsApp. Antes de publicar:

1. Configura la hoja y el Web App siguiendo la guía.
2. Revisa la URL del Web App configurada en `frontend/js/app.js`.
3. Verifica los datos de contacto y los importes antes de recibir pedidos reales.

El endpoint de Apps Script es público para recibir pedidos desde el sitio; no lo trates como una contraseña o credencial privada. Este flujo registra el medio de pago seleccionado, pero no procesa ni confirma pagos.
