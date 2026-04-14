import { RiMapPinLine, RiCompassDiscoverLine, RiRestaurant2Line, RiShoppingBag3Line } from 'react-icons/ri';

export default function Location() {
  const attractions = [
    {
      icon: RiMapPinLine,
      title: 'Playas Cercanas',
      description: 'Acceso directo a playas de arena blanca. A 2 km de Playa Del Carmen.'
    },
    {
      icon: RiRestaurant2Line,
      title: 'Gastronomía',
      description: 'Restaurantes Michelin a 500m. Cocina internacional y local de calidad.'
    },
    {
      icon: RiShoppingBag3Line,
      title: 'Compras',
      description: 'Centro comercial premium a 1 km. Tiendas de lujo y entretenimiento.'
    },
    {
      icon: RiCompassDiscoverLine,
      title: 'Vida Nocturna',
      description: 'Clubs y bares exclusivos a pocos minutos. Entretenimiento de clase mundial.'
    }
  ];

  return (
    <section id="location" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="section-title">Ubicación Estratégica</h2>
        <p className="section-subtitle">
          Un paraíso ubicado en uno de los destinos más exclusivos del caribe
        </p>

        {/* Contenedor principal */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Mapa */}
          <div className="rounded-2xl overflow-hidden shadow-2xl h-96">
            <iframe
              width="100%"
              height="100%"
              frameBorder="0"
              title="Ubicación de la propiedad"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3732.1926850343747!2d-87.07370492346997!3d20.627857106618287!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f4e5a5e5e5e5e5d%3A0x5e5e5e5e5e5e5e5e!2sPlaya%20del%20Carmen%2C%20Quintana%20Roo!5e0!3m2!1ses!2smx!4v1234567890"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Información */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <RiMapPinLine className="text-orange-500 text-2xl shrink-0" />
              <div>
                <h3 className="text-xl font-bold text-secondary">Playa del Carmen, Quintana Roo</h3>
                <p className="text-gray-600">México - Caribe Mexicano</p>
              </div>
            </div>

            <p className="text-gray-700 text-lg leading-relaxed mb-8">
              Ubicada en uno de los destinos más premium de México, nuestra villa se encuentra en una zona exclusiva con acceso directo a playas vírgenes y a minutos de los mejores restaurantes, tiendas y entretenimiento del Caribe.
            </p>

            {/* Atracciones cercanas */}
            <div className="space-y-4">
              {attractions.map((attraction, index) => {
                const Icon = attraction.icon;
                return (
                  <div key={index} className="flex gap-4">
                    <div className="shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-orange-100">
                        <Icon className="text-orange-500 text-lg" />
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold text-secondary mb-1">{attraction.title}</h4>
                      <p className="text-gray-600 text-sm">{attraction.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Datos geográficos */}
            <div className="mt-8 p-6 bg-orange-50 rounded-2xl border border-orange-200">
              <h4 className="font-bold text-secondary mb-4">Distancias Clave:</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">Aeropuerto Internacional</p>
                  <p className="font-bold text-secondary">45 minutos</p>
                </div>
                <div>
                  <p className="text-gray-600">Centro de Playa del Carmen</p>
                  <p className="font-bold text-secondary">10 minutos</p>
                </div>
                <div>
                  <p className="text-gray-600">Tulum (Ruinas)</p>
                  <p className="font-bold text-secondary">45 minutos</p>
                </div>
                <div>
                  <p className="text-gray-600">Xcaret Park</p>
                  <p className="font-bold text-secondary">20 minutos</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
