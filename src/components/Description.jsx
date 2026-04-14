import { RiTeamLine, RiHome2Line, RiLightbulbFlashLine } from 'react-icons/ri';
import { LuBath } from "react-icons/lu";
export default function Description() {
  const features = [
    {
      icon: RiTeamLine,
      label: 'Huéspedes',
      value: '8',
      details: 'Capacidad máxima'
    },
    {
      icon: RiHome2Line,
      label: 'Habitaciones',
      value: '4',
      details: 'Totalmente equipadas'
    },
    {
      icon: LuBath,
      label: 'Baños',
      value: '3',
      details: 'Con acabados premium'
    },
    {
      icon: RiLightbulbFlashLine,
      label: 'Tipo',
      value: 'Lujo',
      details: 'Villa moderna'
    }
  ];

  return (
    <section id="description" className="py-20 px-4 bg-orange-50">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Imagen */}
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop"
              alt="Propiedad"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Contenido */}
          <div>
            <span className="inline-block px-4 py-2 bg-orange-100 text-orange-600 rounded-full text-sm font-semibold mb-4">
              📍 Ubicación Premium
            </span>
            
            <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-6">
              Un Oasis de Elegancia y Confort
            </h2>

            <p className="text-gray-700 text-lg leading-relaxed mb-8">
              Bienvenido a tu refugio perfecto. Esta excepcional villa de lujo combina arquitectura contemporánea con diseño biofílico, creando espacios que respiran y abrazan la naturaleza. Ubicada en primera línea de playa, con acceso privado y vistas panorámicas incomparables.
            </p>

            <p className="text-gray-600 text-base leading-relaxed mb-8">
              Cada detalle ha sido cuidadosamente seleccionado para garantizar tu máximo bienestar. Desde los acabados de mármol italiano hasta la tecnología domótica más avanzada, todo está pensado para que disfrutes de una experiencia inolvidable.
            </p>

            {/* Features Cards */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow">
                    <div className="flex items-center gap-3 mb-2">
                      <Icon className="text-orange-400 text-xl" />
                      <span className="text-2xl font-bold text-secondary">{feature.value}</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-700">{feature.label}</p>
                    <p className="text-xs text-gray-500">{feature.details}</p>
                  </div>
                );
              })}
            </div>

            {/* Puntos destacados */}
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-secondary mb-4">Lo que la hace especial:</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-3 text-gray-700">
                  <span className="text-orange-400 font-bold mt-1">✓</span>
                  <span>Acceso directo a playa privada con arena blanca y aguas cristalinas</span>
                </li>
                <li className="flex items-start gap-3 text-gray-700">
                  <span className="text-orange-400 font-bold mt-1">✓</span>
                  <span>Piscina infinita con vistas al mar y zona de hidromasaje</span>
                </li>
                <li className="flex items-start gap-3 text-gray-700">
                  <span className="text-orange-400 font-bold mt-1">✓</span>
                  <span>Servicio de chef privado e instalaciones para eventos</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
