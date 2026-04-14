import { useState } from 'react';
import { RiArrowLeftSLine, RiArrowRightSLine, RiCloseLine } from 'react-icons/ri';

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const images = [
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&h=400&fit=crop',
      title: 'Vista Principal'
    },
    {
      id: 2,
      url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&h=400&fit=crop',
      title: 'Sala de Estar'
    },
    {
      id: 3,
      url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop',
      title: 'Cocina Gourmet'
    },
    {
      id: 4,
      url: 'https://images.unsplash.com/photo-1579833971363-27f40e8aff5e?w=600&h=400&fit=crop',
      title: 'Dormitorio Principal'
    },
    {
      id: 5,
      url: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&h=400&fit=crop',
      title: 'Piscina y Terraza'
    },
    {
      id: 6,
      url: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&h=400&fit=crop',
      title: 'Baño de Lujo'
    },
    {
      id: 7,
      url: 'https://images.unsplash.com/photo-1570129476519-271b3f1a53c2?w=600&h=400&fit=crop',
      title: 'Jardín Privado'
    },
    {
      id: 8,
      url: 'https://images.unsplash.com/photo-1551632786-de41ec16a41d?w=600&h=400&fit=crop',
      title: 'Vistas al Atardecer'
    }
  ];

  const handleNext = () => {
    setSelectedIndex((selectedIndex + 1) % images.length);
  };

  const handlePrev = () => {
    setSelectedIndex((selectedIndex - 1 + images.length) % images.length);
  };

  return (
    <section id="gallery" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="section-title">Galería de Fotos</h2>
        <p className="section-subtitle">
          Explora cada rincón de esta excepcional propiedad. Cada espacio diseñado para tu comodidad.
        </p>

        {/* Grid de imágenes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {images.map((image, index) => (
            <div
              key={image.id}
              onClick={() => setSelectedIndex(index)}
              className="relative group cursor-pointer overflow-hidden rounded-2xl h-64 md:h-72"
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-semibold">
                  Ver
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/80 to-transparent p-4">
                <p className="text-white font-semibold">{image.title}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedIndex !== null && (
          <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4">
            {/* Botón cerrar */}
            <button
              onClick={() => setSelectedIndex(null)}
              className="absolute top-6 right-6 text-white hover:text-orange-400 transition-colors"
            >
              <RiCloseLine size={32} />
            </button>

            {/* Navegación izquierda */}
            <button
              onClick={handlePrev}
              className="absolute left-6 text-white hover:text-orange-400 transition-colors"
            >
              <RiArrowLeftSLine size={40} />
            </button>

            {/* Imagen ampliada */}
            <div className="flex flex-col items-center gap-4">
              <img
                src={images[selectedIndex].url}
                alt={images[selectedIndex].title}
                className="max-w-4xl max-h-[70vh] rounded-lg"
              />
              <p className="text-white text-center text-lg font-semibold">
                {images[selectedIndex].title} ({selectedIndex + 1} de {images.length})
              </p>
            </div>

            {/* Navegación derecha */}
            <button
              onClick={handleNext}
              className="absolute right-6 text-white hover:text-orange-400 transition-colors"
            >
              <RiArrowRightSLine size={40} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
