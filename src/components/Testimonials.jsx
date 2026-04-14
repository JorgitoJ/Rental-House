import { RiStarFill } from 'react-icons/ri';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sophie Laurent',
      country: 'París, Francia',
      rating: 5,
      text: 'Una experiencia extraordinaria. La villa supera todas las expectativas. Los detalles, la ubicación, el servicio... todo es perfecto. Hemos vuelto 3 veces y volveremos muchas más.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
    },
    {
      name: 'James Mitchell',
      country: 'Nueva York, USA',
      rating: 5,
      text: 'El mejor alojamiento que hemos tenido. La piscina infinita, las vistas, la privacidad absoluta. Es como tener tu propio resort privado. Altamente recomendado para parejas.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
    },
    {
      name: 'María González',
      country: 'Madrid, España',
      rating: 5,
      text: 'La villa es un oasis de lujo y tranquilidad. El personal es excepcional y muy atento. Las comidas fueron deliciosas gracias al chef privado. Una joya en el caribe.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop'
    },
    {
      name: 'David Chen',
      country: 'Hong Kong',
      rating: 5,
      text: 'Increíble. Es el lugar perfecto para retirarse del mundo. La tecnología es de primera clase, el diseño es impecable. Definitivamente volveremos con la familia.',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop'
    },
    {
      name: 'Isabella Rossi',
      country: 'Milán, Italia',
      rating: 5,
      text: 'Elegancia, confort y lujo absoluto. Es como vivir en una revista de arquitectura. Cada rincón es fotografiable. La atención al detalle es admirable.',
      image: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?w=100&h=100&fit=crop'
    },
    {
      name: 'Thomas Anderson',
      country: 'Londres, Reino Unido',
      rating: 5,
      text: 'Simplemente magnífico. Hemos alojado en muchos hoteles de lujo, pero esta villa es diferente. Es como estar en tu segundo hogar. Gracias al equipo increíble.',
      image: 'https://images.unsplash.com/photo-1507051957569-9a2b7a89d128?w=100&h=100&fit=crop'
    }
  ];

  return (
    <section className="py-20 px-4 bg-linear-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="section-title">Lo Que Dicen Nuestros Huéspedes</h2>
        <p className="section-subtitle">
          Miles de huéspedes satisfechos comparten su experiencia extraordinaria
        </p>

        {/* Estadísticas */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {[
            { number: '4.98', label: 'Puntuación Promedio' },
            { number: '847', label: 'Reseñas Positivas' },
            { number: '156%', label: 'Tasa de Repetición' }
          ].map((stat, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-lg text-center border border-orange-100">
              <p className="text-4xl font-bold text-orange-500 mb-2">{stat.number}</p>
              <p className="text-gray-600 font-semibold">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Testimonios Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
            >
              {/* Estrellas */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <RiStarFill key={i} size={16} className="text-yellow-400" />
                ))}
              </div>

              {/* Texto del testimonial */}
              <p className="text-gray-700 mb-6 text-sm leading-relaxed italic">
                "{testimonial.text}"
              </p>

              {/* Información del autor */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-bold text-secondary text-sm">{testimonial.name}</p>
                  <p className="text-gray-600 text-xs">{testimonial.country}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-lg text-gray-700 mb-6">
            ¿Quieres tener tu propia experiencia extraordinaria?
          </p>
          <button className="btn-primary">
            Ver Disponibilidad y Reservar
          </button>
        </div>
      </div>
    </section>
  );
}
