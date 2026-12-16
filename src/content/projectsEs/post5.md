---
description: "Registro de asistencia con tarjetas NFC"
badge: "Proyecto de IoT"
---

**YouAccess** es una aplicación web para registrar la asistencia de personas mediante tarjetas NFC.

El sistema se compone de tres proyectos que trabajan en conjunto.

**Dispositivo.** Una placa ESP32 programada en C y equipada con un módulo NFC lee las tarjetas.

**Backend.** Desarrollado con Node.js, Express y Socket.io, se encarga de la lógica del sistema, la conexión con MongoDB, la integración con el módulo NFC, el envío de correos con Nodemailer y la autenticación mediante JWT, entre otras funciones.

**Frontend.** Desarrollado con Quasar Framework, consulta la API para mostrar los datos en dos interfaces.

- **Usuario.** Permite registrarse en el sistema y consultar todo el historial de asistencia personal.
- **Administrador.** Permite consultar la asistencia de cualquier usuario, generar informes, asignar tarjetas NFC y crear departamentos, entre otras funciones.
