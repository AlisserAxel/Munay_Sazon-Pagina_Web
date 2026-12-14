# Munay Sazón — Página Web

Sitio web frontend para **Munay Sazón**, restaurante de comida cusqueña. Desarrollado con React + TypeScript + Vite.

## Tecnologías
- React 19 + TypeScript
- Vite
- Tailwind CSS v4 (tema con tokens andinos)
- React Router DOM
- Framer Motion
- React Hook Form + Zod

## Páginas
- `/` Inicio
- `/menu` Carta con filtros y detalle de platos
- `/nosotros` Historia y valores
- `/contacto` Información, mapa y formulario de reserva/contacto

## Desarrollo

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Nota
Proyecto frontend-only. El formulario de contacto/reserva funciona en el cliente (guarda en `localStorage` y permite confirmar por WhatsApp). Las imágenes son placeholders de Unsplash centralizadas en `src/data/dishes.ts`.
