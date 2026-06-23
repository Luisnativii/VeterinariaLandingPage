# La Casa del Perro - Landing Page

Landing page responsive en **React + Vite + Tailwind CSS** para “La Casa del Perro | Hospital Veterinario en Apopa, San Salvador”.

La página replica la estructura visual de la referencia, incluye secciones de servicios, sobre nosotros, especialidades, galería, opiniones, valores, preguntas frecuentes, ubicación con mapa y contacto. No incluye formulario de citas: todos los llamados a “Agendar cita” abren WhatsApp con mensaje prellenado.

## Tecnologías

- React
- Vite
- Tailwind CSS
- Lucide React

## Requisitos previos

Instala Node.js y npm. Se recomienda Node.js 20 o superior.

Puedes verificar tus versiones con:

```bash
node -v
npm -v
```

## Instalación

Desde la raíz del proyecto ejecuta:

```bash
npm install
```

## Ejecutar en desarrollo

Para iniciar el servidor local:

```bash
npm run dev
```

Vite mostrará una URL similar a:

```text
http://localhost:5173/
```

Abre esa URL en tu navegador para ver la landing page.

## Generar build de producción

Para compilar la aplicación:

```bash
npm run build
```

El resultado se genera en la carpeta:

```text
dist/
```

Para previsualizar el build:

```bash
npm run preview
```

## Configurar WhatsApp

El número de WhatsApp está centralizado en:

```text
src/data.js
```

Edita esta constante si necesitas cambiarlo:

```js
export const WHATSAPP_NUMBER = "50371162267";
```

Todos los botones de “Agendar cita” usan este formato:

```text
https://wa.me/503XXXXXXXX?text=Hola,%20quiero%20agendar%20una%20cita%20para%20mi%20mascota
```

## Funcionalidades implementadas

- Navbar fijo con scroll suave.
- Menú móvil que abre y cierra correctamente.
- Hero principal con imagen veterinaria.
- Botón “Agendar cita” conectado a WhatsApp.
- Botón “Llamar ahora” con enlace `tel:`.
- Botón “Ver ubicación” con scroll a la sección del mapa.
- Servicios y especialidades veterinarias.
- Sección de opiniones y galería.
- Sección de misión, visión y valores.
- Ubicación para La Casa del Perro en Apopa, San Salvador.
- Mapa incrustado con iframe.
- Contacto sin formulario de citas.
- Botón flotante de WhatsApp fijo abajo a la derecha.
- Animaciones suaves con hover y transiciones.

## Estructura principal

```text
src/
├── App.jsx
├── data.js
├── main.jsx
├── styles.css
└── components/
    ├── FloatingWhatsApp.jsx
    ├── Header.jsx
    └── Sections.jsx
```

## Notas

Este proyecto es solo frontend. No incluye backend, formularios de citas, Docker, Maven ni archivos de Spring Boot.
