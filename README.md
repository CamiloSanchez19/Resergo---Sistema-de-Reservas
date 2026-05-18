# ReserGo

ReserGo es una landing page para un sistema de reservas automatizado, pensada para transmitir confianza, claridad y conversión. El proyecto combina una interfaz oscura con acentos verdes, animaciones suaves y una estructura modular para presentar el producto de forma profesional.

## Contenido

- Descripción general
- Características principales
- Tecnologías
- Requisitos
- Instalación y uso
- Scripts disponibles
- Estructura del proyecto
- Componentes y secciones
- Notas de implementación
- Contacto

## Descripción general

La aplicación está construida con React y Vite, y organiza su contenido en secciones reutilizables para facilitar el mantenimiento y futuras extensiones. La experiencia visual está orientada a una presentación comercial limpia, con navegación fluida, jerarquía clara y llamadas a la acción visibles.

## Características principales

- Navegación fija con versión móvil adaptada
- Hero section con propuesta de valor y llamada a la acción principal
- Sección de características con tarjetas reutilizables
- Testimonios en carrusel continuo
- Planes de precios con énfasis visual en la opción destacada
- Formulario de contacto estilizado
- Bloque final de conversión con CTA principal
- Desplazamiento suave con Lenis
- Animaciones de entrada con Motion

## Tecnologías

- React 19
- React Router DOM 7
- Vite
- Tailwind CSS 4
- Motion
- Lenis
- React Fast Marquee
- Lucide React

## Requisitos

- Node.js 18 o superior
- npm

## Estructura del proyecto

- `src/components/`: componentes reutilizables de interfaz
- `src/data/`: contenido estático del sitio
- `src/pages/`: páginas de nivel superior
- `src/sections/`: bloques principales de la landing page
- `src/globals.css`: estilos globales y base visual

## Componentes y secciones

### Componentes

- `Navbar`: navegación principal y versión móvil
- `Footer`: cierre de página con enlaces y redes
- `SectionTitle`: encabezado reutilizable para cada bloque
- `TestimonialCard`: tarjeta individual de testimonio
- `TiltImage`: imagen principal con efecto de inclinación
- `LenisScroll`: configuración del desplazamiento suave

### Secciones

- `HeroSection`: propuesta de valor y CTAs iniciales
- `FeaturesSection`: características y demostraciones visuales
- `TestimonialSection`: prueba social con testimonios
- `PricingSection`: planes y precios
- `ContactSection`: formulario de contacto
- `CTASection`: cierre con llamado a la acción

## Notas de implementación

- El proyecto usa módulos ES6 y configuración moderna de Vite.
- Tailwind CSS se integra mediante el plugin oficial de Vite.
- Las animaciones se resuelven con Motion y disparadores por viewport.
- Lenis se usa para suavizar el scroll sin dependencias pesadas.
- Los datos de contenido están centralizados en `src/data/` para evitar duplicación.

## Autor

Camilo Sanchez 
