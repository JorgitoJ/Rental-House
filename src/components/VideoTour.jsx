import { useState } from 'react';
import { RiPlayCircleFill } from 'react-icons/ri';

export default function VideoTour() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="py-20 px-4 bg-linear-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="section-title">Recorrido Virtual</h2>
        <p className="section-subtitle">
          Explora cada rincón de la propiedad desde la comodidad de tu hogar
        </p>

        {/* Video Container */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl max-w-4xl mx-auto">
          {/* Placeholder con imagen de fondo */}
          <div 
            className="relative h-96 md:h-screen/2 bg-cover bg-center flex items-center justify-center cursor-pointer group"
            style={{
              backgroundImage: 'url("https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&h=800&fit=crop")'
            }}
            onClick={() => setIsPlaying(true)}
          >
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-300" />
            
            {/* Play Button */}
            {!isPlaying && (
              <div className="relative z-10 flex items-center justify-center">
                <div className="w-24 h-24 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:bg-white/30 transition-all duration-300 group-hover:scale-110">
                  <RiPlayCircleFill size={48} className="text-white ml-2" />
                </div>
              </div>
            )}

            {/* Video iframe */}
            {isPlaying && (
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                title="Tour Virtual de la Propiedad"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )}
          </div>
        </div>

        {/* Descripción */}
        <div className="mt-12 text-center max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-secondary mb-4">
            Experiencia Inmersiva en 360°
          </h3>
          <p className="text-gray-700 text-lg leading-relaxed">
            Nuestro tour virtual te permite explorar cada habitación, terraza y rincón especial de la propiedad. Utiliza tu mouse para navegar o accede con tu dispositivo móvil para una experiencia VR completa. Sentirás como si estuvieras caminando por la villa.
          </p>
        </div>

        {/* Características del tour */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {[
            {
              title: 'Alta Definición',
              desc: 'Fotos en 4K con detalles cristalinos'
            },
            {
              title: 'Experiencia VR',
              desc: 'Compatible con gafas de realidad virtual'
            },
            {
              title: 'Navegación Intuitiva',
              desc: 'Interfaz fácil de usar desde cualquier dispositivo'
            }
          ].map((feature, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-lg text-center hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-orange-500 font-bold text-xl">{index + 1}</span>
              </div>
              <h4 className="font-bold text-secondary mb-2">{feature.title}</h4>
              <p className="text-gray-600 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
