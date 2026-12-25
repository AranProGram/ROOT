# /ROOT

Panel de estudio para Arán y Bea. Versión inicial sin dependencias.

## Desarrollo

Ejecutar desde el directorio del proyecto con Python 3 instalado.

    python3 -m http.server 8080 --bind 127.0.0.1 --directory dist

Abrir http://127.0.0.1:8080 en el navegador. Comprobar la sintaxis con `node --check dist/app.js`. Para probar la persistencia, crear un apunte, recargar y buscar su título. Para comprobar los contadores, desmarcar temporalmente un perfil en una máquina y volver a marcarlo.

## Privacidad y almacenamiento

La interfaz vive en dist. Los perfiles son etiquetas, sin autenticación propia. Los datos se guardan en localStorage por origen y navegador. Exportar desde Copias de seguridad antes de borrar los datos del navegador o cambiar de dominio. Restaurar sustituye el contenido completo. No incluir secretos ni subir copias personales a Git. Mantener el despliegue privado.

El historial inicial reproduce los dos retos completados. Los apuntes de ejemplo son independientes de Notion. Falta integrar sincronización entre equipos y cuentas con permisos individuales.
