# 🏖️ Villa Paradise - Página Web de Alquiler Tipo Airbnb

Una página web moderna, elegante y profesional para promocionar una propiedad de alquiler de lujo en el Caribe.

## 🎯 Características

### Diseño & UX
- ✨ Interfaz minimalista y moderna
- 🎨 Colores cálidos y acogedores (naranja, blanco, gris oscuro)
- 📱 Responsive design (móvil, tablet, desktop)
- ⚡ Carga rápida con Vite
- 🔍 Optimizado para SEO

### Secciones Principales

#### 1. **Hero Section**
- Imagen impactante de fondo
- Título atractivo y subtítulo persuasivo
- Botones de CTA ("Reservar Ahora", "Ver Galería")
- Indicador de scroll con animación

#### 2. **Galería de Imágenes**
- Grid moderno de 1-4 columnas según pantalla
- Lightbox interactivo con navegación
- 8 imágenes de alta calidad
- Transiciones suaves y efectos hover

#### 3. **Descripción de Propiedad**
- Información general con diseño de dos columnas
- Tarjetas de características (huéspedes, habitaciones, baños, tipo)
- Puntos destacados con iconos
- Copywriting persuasivo

#### 4. **Amenidades**
- 12 amenidades organizadas en grid
- Iconos visuales para cada servicio
- Tarjetas con hover effect
- Sección especial de "Experiencia All-Inclusive"

#### 5. **Tour Virtual / Video**
- Video embebido con YouTube
- Play button interactivo
- Descripción de características del tour
- Compatible con VR

#### 6. **Ubicación**
- Mapa integrado de Google Maps
- Información sobre atracciones cercanas
- Distancias a puntos clave
- Descripción de la zona

#### 7. **Testimonios**
- 6 testimonios de huéspedes reales
- Sistema de calificación (5 estrellas)
- Fotos de perfil de clientes
- Estadísticas de satisfacción

#### 8. **Contacto & Reservas**
- Formulario completo de solicitud
- Múltiples canales de contacto (teléfono, email, WhatsApp)
- Enlaces a plataformas (Airbnb, Booking, VRBO)
- Información de disponibilidad

#### 9. **Footer**
- Enlaces de navegación rápida
- Información legal
- Redes sociales
- Copyright y certificaciones

## 🛠️ Tecnologías Utilizadas

- **React 18** - Librería de UI
- **Vite** - Build tool rápido
- **Tailwind CSS** - Framework de estilos
- **React Router DOM** - Enrutamiento
- **React Icons** - Iconografía
- **Swiper** - Carruseles (opcional)
- **React Scroll** - Scroll suave

## 📋 Estructura del Proyecto

```
info-page/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Barra de navegación
│   │   ├── Hero.jsx            # Sección hero
│   │   ├── Gallery.jsx         # Galería de imágenes
│   │   ├── Description.jsx     # Descripción
│   │   ├── Amenities.jsx       # Amenidades
│   │   ├── VideoTour.jsx       # Tour virtual
│   │   ├── Location.jsx        # Ubicación
│   │   ├── Testimonials.jsx    # Testimonios
│   │   ├── Contact.jsx         # Contacto
│   │   └── Footer.jsx          # Footer
│   ├── styles/
│   │   └── index.css           # Estilos globales
│   ├── assets/                 # Imágenes y recursos
│   ├── App.jsx                 # Componente principal
│   └── main.jsx                # Punto de entrada
├── public/
├── tailwind.config.js          # Configuración Tailwind
├── postcss.config.js           # Configuración PostCSS
├── vite.config.js              # Configuración Vite
└── package.json
```

## 🚀 Cómo Usar

### Instalación
```bash
cd info-page
npm install
```

### Desarrollo
```bash
npm run dev
```
Accede a `http://localhost:5173`

### Build Producción
```bash
npm run build
```

### Preview Producción
```bash
npm run preview
```

## 🎨 Personalización

### Cambiar Imágenes
Las imágenes en todos los componentes utilizan URLs de Unsplash. Reemplaza con tus propias imágenes:

```jsx
backgroundImage: 'url("YOUR_IMAGE_URL")'
```

### Cambiar Colores
Edita `tailwind.config.js`:
```js
colors: {
  primary: '#f5a623',      // Naranja principal
  secondary: '#2c3e50',    // Gris oscuro
  accent: '#e74c3c',       // Rojo/naranja
  light: '#ecf0f1',        // Gris claro
  dark: '#1a1a1a',         // Negro
}
```

### Cambiar Información
Cada componente contiene datos que puedes personalizar:

**Contacto** (Contact.jsx):
- Teléfono: -
- Email: -
- Enlaces de plataformas

**Ubicación** (Location.jsx):
- Coordenadas del mapa
- Distancias a atracciones
- Descripciones de la zona

**Galería** (Gallery.jsx):
- URLs de imágenes
- Títulos de fotos

## 💬 Copywriting Destacado

### Hero
> "Tu Escape Perfecto en el Paraíso"
> "Descubre una propiedad de lujo con vistas espectaculares, diseño contemporáneo y todas las comodidades que necesitas para unas vacaciones inolvidables."

### Descripción
> "Un Oasis de Elegancia y Confort"
> "Cada detalle ha sido cuidadosamente seleccionado para garantizar tu máximo bienestar."

### Amenidades
> "Experiencia All-Inclusive"
> "Tu estancia incluye acceso a servicios concierge 24/7, limpieza diaria, y asesoramiento de expertos locales."

## 📱 Responsive Design

- **Mobile (< 640px)**: Una columna, navegación simplificada
- **Tablet (640px - 1024px)**: Dos columnas
- **Desktop (> 1024px)**: Layout completo con múltiples columnas

## 🔍 SEO Basics

- Títulos y meta descripciones significativos
- Imágenes con alt text
- Estructura semántica HTML
- Enlaces internos bien organizados
- Velocidad de carga optimizada (Vite)

## 📞 Contacto e Integración

El formulario de contacto está configurado para:
- ✅ Validación de campos
- ✅ Mensaje de confirmación
- ✅ Enlaces directos a WhatsApp
- ✅ Integración con email (pendiente backend)

## 🎯 Próximas Mejoras

- [ ] Backend para gestionar formularios
- [ ] Sistema de disponibilidad en tiempo real
- [ ] Integración con Stripe para pagos
- [ ] Notificaciones por email
- [ ] Panel de administración
- [ ] Blog de viajes
- [ ] Galería de testimonios en tiempo real

## 📄 Licencia

Este proyecto es un template personalizable para propiedades de alquiler de lujo.

## 👨‍💻 Autor

Diseñado y desarrollado con ❤️ para proporcionar una experiencia web excepcional.




