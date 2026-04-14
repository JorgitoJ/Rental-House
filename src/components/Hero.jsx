import { useState } from 'react';
import { RiArrowDownSLine } from 'react-icons/ri';

export default function Hero() {
  const [isLoaded] = useState(true);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Imagen de fondo */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'linear-gradient(135deg, rgba(245, 166, 35, 0.4) 0%, rgba(44, 62, 80, 0.5) 100%), url("https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&h=800&fit=crop")',
          backgroundAttachment: 'fixed'
        }}
      />

      {/* Contenido */}
      <div className={`relative z-10 p-10 text-center text-white px-4 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        
        <div className="mb-4">
          <span className="inline-block px-4 py-2 bg-orange-400/30 backdrop-blur-md rounded-full text-sm font-semibold">
            ✨ La experiencia que buscabas
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 font-playfair leading-tight">
          Tu Escape Perfecto en el Paraíso
        </h1>

        <p className="text-lg md:text-2xl mb-8 text-gray-100 max-w-3xl mx-auto font-light">
          Descubre una propiedad de lujo con vistas espectaculares, diseño contemporáneo y todas las comodidades que necesitas para unas vacaciones inolvidables.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button 
            onClick={() => scrollToSection('contact')}
            className="btn-primary"
          >
            Reservar Ahora
          </button>
          
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <RiArrowDownSLine 
            size={32} 
            className="text-white cursor-pointer"
            onClick={() => scrollToSection('description')}
          />
        </div>
      </div>

      {/* Overlay oscuro inferior para mejor legibilidad */}
      <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-black/30" />
    </section>
  );
}
