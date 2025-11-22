#  Resergo - Sistema de Reservas Automatizado

Un moderno sistema de gestión de reservas que funciona **24/7** sin intervención manual. Diseñado para pequeñas y medianas empresas que desean automatizar sus reservas y aumentar su capacidad de conversión.


## Tabla de Contenidos

- [Características](#características)
- [Instalación](#instalación)
- [Uso](#uso)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Tecnologías](#tecnologías)
- [Scripts Disponibles](#scripts-disponibles)
- [Componentes](#componentes)
- [Secciones](#secciones)
- [Contacto](#contacto)

## Características

✅ **Configuración Rápida** - Comienza en tan solo 5 minutos con setup automatizado  
✅ **Reservas 24/7** - Sistema completamente automatizado que funciona sin parar  
✅ **Sin Tarjeta de Crédito** - Prueba gratis sin requerir datos de pago  
✅ **Prueba Gratuita de 30 Días** - Acceso completo a todas las funciones  
✅ **Instalación Rápida** - Listo para usar en 15 minutos  
✅ **Experiencia Perfecta** - Interfaz moderna y responsive en cualquier dispositivo  
✅ **Altamente Personalizable** - Adapta colores, horarios y flujos a tu negocio  
✅ **Desplazamiento Suave** - Navegación fluida con Lenis Scroll  
✅ **Animaciones Dinámicas** - Transiciones profesionales con Motion  



## Tecnologías

### Frontend Framework
- **React** v19.1.0 - Librería de interfaz de usuario
- **React Router DOM** v7.8.2 - Enrutamiento de aplicaciones

### Estilo y Diseño
- **Tailwind CSS** v4.1.13 - Framework de CSS utilitario
- **@tailwindcss/vite** v4.1.13 - Plugin de Vite para Tailwind

### Animaciones y UX
- **Motion** v12.23.12 - Animaciones y transiciones
- **Lenis** v1.3.11 - Desplazamiento suave y fluido
- **React Fast Marquee** v1.6.5 - Componente de marquesina

### Iconos
- **Lucide React** v0.542.0 - Librería de iconos SVG

### Build Tools
- **Vite** v7.1.2 - Build tool rápido
- **@vitejs/plugin-react** v5.0.0 - Plugin React para Vite

### Desarrollo
- **ESLint** v9.33.0 - Linter de JavaScript
- **TypeScript Types** para React y React DOM

## Componentes

### Componentes Principales

#### **Navbar**
Barra de navegación responsive con enlaces a las secciones principales.

#### **Footer**
Pie de página con información de contacto y enlaces importantes.

#### **SectionTitle**
Componente reutilizable para títulos de secciones con estilos consistentes.

#### **TestimonialCard**
Tarjetas de testimonios de clientes con diseño atractivo.

#### **TiltImage**
Componente de imagen con efecto de inclinación 3D al pasar el ratón.

#### **LenisScroll**
Implementa desplazamiento suave Lenis en toda la aplicación.

## Secciones de la Página

### 1. **HeroSection**
- Sección principal con headline impactante
- Botón de llamada a la acción (CTA)
- Características destacadas
- Banner con información de prueba gratuita

### 2. **FeaturesSection**
Presenta las características clave del sistema:
- Configuración en 5 minutos
- Experiencia perfecta
- Altamente personalizable

### 3. **TestimonialSection**
Muestra testimonios y referencias de clientes satisfechos.

### 4. **PricingSection**
Planes de precios con diferentes opciones según las necesidades.

### 5. **ContactSection**
Formulario de contacto para consultas y demás información.

### 6. **CTASection**
Sección final con un llamado a la acción principal para conversiones.

## Datos Estáticos

El proyecto utiliza archivos de datos en `src/data/` para mantener la información centralizada:

- **features.js** - Características del producto
- **pricing.js** - Planes y precios
- **testimonial.js** - Testimonios de clientes
- **navlinks.js** - Enlaces de navegación
- **footer.js** - Información del pie de página


### Animaciones
- Animaciones suaves con Motion library
- Efectos de entrada/salida en secciones
- Transiciones fluidas con spring physics


### Optimización
- Lazy loading con Vite
- Hot Module Replacement en desarrollo
- Build optimizado para producción


## Configuración

### Vite (`vite.config.js`)
```javascript
- Plugin React para soporte de JSX
- Plugin Tailwind CSS para estilos
```

### ESLint (`eslint.config.js`)
- Configuración estándar de JavaScript
- Reglas para React Hooks
- React Refresh plugin



## Notas de Desarrollo

- El proyecto usa módulos ES6 (`"type": "module"` en package.json)
- Tailwind CSS está integrado mediante el plugin de Vite
- Las animaciones se implementan con Motion y viewport triggers
- Lenis proporciona un desplazamiento suave personalizado




## Checklist de Features

- [x] Sistema de reservas automatizado
- [x] Página de inicio responsive
- [x] Secciones de características
- [x] Testimonios de clientes
- [x] Planes de precios
- [x] Formulario de contacto
- [x] Animaciones suaves
- [x] Desplazamiento fluido
- [ ] Backend de autenticación
- [ ] Dashboard de administración
- [ ] Integración de pagos
- [ ] Notificaciones por email

---


## Desarrollador del Proyecto   

- Camilo Andres Sanchez Roncancio
- scamilosanchez1941@gmail.com
- www.linkedin.com/in/camilo-sánchez-roncancio-0b7717274