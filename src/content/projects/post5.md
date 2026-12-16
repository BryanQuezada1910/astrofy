---
title: "YouAccess"
description: "Attendance tracking with NFC cards"
pubDate: "Dec 2024"
images: ["/youaccess/Mockup-YouAccess.webp", "/youaccess/nfc-module.webp", "/youaccess/youaccess-1.webp", "/youaccess/youaccess-2.webp", "/youaccess/youaccess-3.webp", "/youaccess/youaccess-4.webp", "/youaccess/youaccess-5.webp", "/youaccess/youaccess-6.webp", "/youaccess/youaccess-7.webp", "/youaccess/youaccess-8.webp", "/youaccess/youaccess-9.webp", "/youaccess/youaccess-10.webp", "/youaccess/youaccess-11.webp"]
badge: "IoT Project"
tags: ["Esp32", "NodeJS", "Express", "MongoDB", "Quasar Framework"]
url: "https://youaccess.netlify.app/"
repoUrl: "https://github.com/BryanQuezada1910/access-control-backend"
order: 3
---

## The challenge

Attendance starts with a physical card. The challenge was to turn each scan into a record that people could review and administrators could use in reports.

## My contribution

I worked on connecting the NFC reader, backend and web interface. The reader uses an **ESP32** board programmed in C. The backend connects the device to MongoDB with Node.js, Express and Socket.IO, handles JWT authentication and sends email through Nodemailer.

## The solution

The **Quasar** application uses the API to provide two views. Users can register and review their attendance history. Administrators can assign cards, create departments, look up anyone’s records and generate reports.
