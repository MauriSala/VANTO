# Pedidos con Google Sheets y Apps Script

Esta tienda estática envía los pedidos a una hoja de Google Sheets mediante un Web App de Apps Script. No requiere Node.js, frameworks ni una base de datos externa.

## 1. Crear y preparar la hoja

1. Abre [script.google.com](https://script.google.com/) con la cuenta que será propietaria de los pedidos y crea un proyecto.
2. Reemplaza el contenido de `Code.gs` del proyecto por el archivo `Code.gs` de este sitio y guarda.
3. En la lista de funciones, ejecuta `setupOrdersSheet` y concede los permisos solicitados.
4. En el registro de ejecución aparecerá la URL de la hoja `Pedidos Drill Co.`. La pestaña `Pedidos` y sus encabezados se crean automáticamente. Configura la zona horaria de la hoja como `America/Bogota`.

La pestaña incluye fecha/hora, ID del pedido, datos de entrega, departamento y municipio, método y medio de pago, productos, tallas, cantidades, detalle JSON y total en COP. En `Productos` se indica la clase (`Drill` o `Cargo`) junto al nombre y color; el detalle JSON también conserva la clase, el precio unitario y el subtotal de cada producto. Cada producto del pedido ocupa una fila separada y conserva el mismo ID de pedido, mientras que `Tallas` y `Cantidades` muestran el valor correspondiente a esa fila.

## 2. Publicar el endpoint

1. En Apps Script selecciona **Implementar > Nueva implementación**.
2. Tipo: **Aplicación web**.
3. Ejecutar como: **Yo**.
4. Quién tiene acceso: **Cualquier persona**. Es necesario porque el sitio estático envía pedidos sin iniciar sesión de Google.
5. Implementa y copia la URL terminada en `/exec`.
6. En `js/app.js`, reemplaza `PEGA_AQUI_LA_URL_DEL_WEB_APP_DE_APPS_SCRIPT` en `ORDER_API_URL` por esa URL. Si editas el proyecto Apps Script después de implementarlo, crea una nueva versión de la implementación. Para aplicar cambios del registro de pedidos, copia el `Code.gs` actualizado en Apps Script, crea una nueva versión de la implementación y actualiza el sitio.

## 3. Configurar WhatsApp

En `js/app.js`, reemplaza `57XXXXXXXXXX` en `WHATSAPP_NUMBER` por el número real, solo con dígitos y código de país, sin `+`, espacios ni guiones. Ejemplo de formato: `573001234567`.

## 4. Probar

Publica el sitio en un alojamiento HTTPS para contenido estático, completa un pedido de prueba y confirma que:

1. Aparece una nueva fila en la pestaña `Pedidos`.
2. Solo después de la confirmación del servidor, se abre WhatsApp con el resumen del pedido.
3. Si Apps Script devuelve un error, se conserva el carrito y el formulario para reintentar.

La respuesta de Apps Script se recibe en un iframe oculto mediante `postMessage`; no se usa `fetch` cross-origin, cuya respuesta suele quedar bloqueada por las restricciones CORS del Web App.

## Seguridad y pagos

El Web App debe ser público para aceptar el envío desde un sitio estático. Las validaciones del navegador mejoran la experiencia y Apps Script vuelve a validar los datos, pero un endpoint público no puede demostrar que un precio enviado por el navegador sea auténtico. Verifica los importes antes de despachar y no uses este flujo para procesar pagos: elegir Nequi o Bre-B solo registra el medio seleccionado y no confirma que el pago se haya realizado. Protege el acceso a la hoja y limita quién puede compartirla.