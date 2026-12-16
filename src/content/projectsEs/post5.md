---
description: "Registro de asistencia con tarjetas NFC"
badge: "Proyecto de IoT"
---

## El reto

El registro de asistencia empieza con una tarjeta física. El desafío era conectar esa lectura con un historial que las personas pudieran consultar y que los administradores pudieran usar para generar informes.

## Mi aporte

Trabajé en la integración del lector NFC, el backend y la interfaz web. El lector usa una placa **ESP32** programada en C. El backend conecta el dispositivo con MongoDB mediante Node.js, Express y Socket.IO, y gestiona la autenticación con JWT y el envío de correos con Nodemailer.

## La solución

La aplicación en **Quasar** consulta la API y ofrece dos vistas. Cada usuario puede registrarse y consultar su historial de asistencia. Los administradores pueden asignar tarjetas, crear departamentos, revisar los registros de cualquier usuario y generar informes.
