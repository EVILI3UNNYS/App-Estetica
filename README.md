# Estética Pro

Aplicación para llevar la caja y el inventario de una estética. Permite registrar ventas, ajustar existencias, guardar fichas de clientas y consultar el historial de cierres.

## Probar la versión web

Con Python 3 instalado, abre una terminal en la raíz del repositorio y ejecuta:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Abre [la aplicación local](http://127.0.0.1:8000/) en tu navegador. Para recorrerla, registra una venta de ejemplo, revisa el total en **Ventas de Hoy**, cierra la caja y consulta el movimiento en **Historial de Cierres**.

## Cómo guarda los datos

La aplicación usa `localStorage` del navegador para conservar los registros al recargar la página. Para volver a verlos, abre la misma dirección en el mismo perfil del navegador. Borrar los datos del sitio también borra esos registros.

## Dónde leer el código

- [Interfaz](index.html): pantallas de caja, inventario, clientas e historial.
- [Lógica de la aplicación](app.js): cobros, ajustes de stock, cierre de caja y guardado local.
- [Proyecto Android](android): integración de la aplicación web con Capacitor.
