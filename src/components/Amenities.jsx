import {
  RiWifiLine,
  RiWindyLine,
  RiWaterFlashLine,
  RiCarLine,
  RiRestaurant2Line,
  RiMovie2Line,
  RiSunLine,
  RiFireLine,
  RiMusicLine,
  RiShieldCheckLine,
  RiPlantLine
} from 'react-icons/ri';
import { CgGym } from "react-icons/cg";

export default function Amenities() {
  const amenities = [
    {
      icon: RiWifiLine,
      name: 'WiFi Ultra Rápido',
      description: 'Conexión de fibra óptica 1Gbps en toda la propiedad'
    },
    {
      icon: RiWindyLine,
      name: 'Aire Acondicionado',
      description: 'Sistema inteligente en todas las habitaciones'
    },
    {
      icon: RiWaterFlashLine,
      name: 'Piscina Infinita',
      description: 'Piscina privada con vistas al mar y jacuzzi'
    },
    {
      icon: RiCarLine,
      name: 'Estacionamiento',
      description: 'Garaje privado para 3 vehículos con carga eléctrica'
    },
    {
      icon: RiRestaurant2Line,
      name: 'Cocina Gourmet',
      description: 'Equipada con electrodomésticos de última generación'
    },
    {
      icon: RiMovie2Line,
      name: 'Home Cinema',
      description: 'Sala de cine con proyector 4K y sonido surround'
    },
    {
      icon: CgGym,
      name: 'Gimnasio',
      description: 'Equipamiento completo para entrenamientos'
    },
    {
      icon: RiSunLine,
      name: 'Terraza Panorámica',
      description: 'Espacio para relajación con muebles de diseño'
    },
    {
      icon: RiFireLine,
      name: 'Jacuzzi Exterior',
      description: 'Hidromasaje con vistas a las estrellas'
    },
    {
      icon: RiMusicLine,
      name: 'Sistema de Sonido',
      description: 'Audio profesional integrado en interior y exterior'
    },
    {
      icon: RiShieldCheckLine,
      name: 'Seguridad 24/7',
      description: 'Sistema de vigilancia y vigilancia profesional'
    },
    {
      icon: RiPlantLine,
      name: 'Jardín Paisajístico',
      description: 'Diseño botánico con plantas tropicales selectas'
    }
  ];

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="section-title">Comodidades Excepcionales</h2>
        <p className="section-subtitle">
          Cada detalle diseñado para ofrecerte una experiencia de lujo incomparable
        </p>

        {/* Grid de amenidades */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {amenities.map((amenity, index) => {
            const Icon = amenity.icon;
            return (
              <div
                key={index}
                className="group bg-linear-to-br from-white to-orange-50 rounded-2xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-orange-100"
              >
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-linear-to-br from-orange-400 to-orange-500 text-white mb-4 group-hover:scale-110 transition-transform duration-300 mx-auto">
                  <Icon size={24} />
                </div>
                <h3 className="text-lg font-bold text-center text-secondary mb-2">
                  {amenity.name}
                </h3>
                <p className="text-sm text-gray-600 text-center">
                  {amenity.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Destacado especial */}
        <div className="mt-16 bg-linear-to-r from-orange-400 via-orange-500 to-orange-600 rounded-3xl p-8 text-white text-center shadow-2xl">
          <h3 className="text-2xl md:text-3xl font-bold mb-3">
            ✨ Experiencia All-Inclusive
          </h3>
          <p className="text-lg max-w-2xl mx-auto mb-6">
            Tu estancia incluye acceso a servicios concierge 24/7, limpieza diaria, y asesoramiento de expertos locales para actividades y entretenimiento.
          </p>
          <button className="px-8 py-3 bg-white text-orange-500 font-bold rounded-full hover:bg-gray-100 transition-all duration-300">
            Conocer Más Servicios
          </button>
        </div>
      </div>
    </section>
  );
}
