# Estudio Ferreyra

Sitio de una sola página para **Estudio Ferreyra**, un estudio contable de Córdoba (Argentina) pensado para emprendedores jóvenes que no saben de impuestos y les tienen miedo. Lenguaje claro, tono serio-moderno y una primera consulta por formulario, WhatsApp o mail.

> **Caso práctico con cliente ficticio.** El estudio, sus profesionales, la dirección, el teléfono, el WhatsApp, el mail y las matrículas son inventados. No es un negocio real ni un sitio publicado por él.

**Demo:** https://estudio-ferreyra-neon.vercel.app

## Qué incluye

Inicio, El estudio, Servicios, A quién acompañan, Presencial y online, y Contacto. La consulta arma un mensaje listo para enviar por WhatsApp o mail. Sin backend ni base de datos: el sitio es estático.

## Stack

Astro 7, Tailwind CSS 4 y TypeScript. Sin librerías de componentes ni de animación (transiciones en CSS).

## Cómo correrlo

Requiere Node 22.12 o superior.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
npm run preview  # sirve dist/ localmente
```

Los datos del estudio (contacto, horarios, servicios) están en `src/data/` y se cambian solo ahí.

## Autoría

Diseño y desarrollo: Suny Ricarte Ramírez Pérez · [GitHub](https://github.com/SunyPR)
