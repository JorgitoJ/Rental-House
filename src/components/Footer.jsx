import { RiFacebookCircleLine, RiInstagramLine, RiTwitterXLine, RiLinkedinBoxLine, RiHeartFill } from 'react-icons/ri';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: RiFacebookCircleLine, label: 'Facebook', href: '#' },
    { icon: RiInstagramLine, label: 'Instagram', href: '#' },
    { icon: RiTwitterXLine, label: 'Twitter', href: '#' },
    { icon: RiLinkedinBoxLine, label: 'LinkedIn', href: '#' }
  ];

  return (
    <footer className="bg-secondary text-white">
      {/* Contenido principal */}
      <div className="px-4 py-16">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 mb-12">
          {/* Sobre nosotros */}
          <div>
            <h3 className="text-xl font-bold mb-4">Villa Paradise</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Ofreciendo experiencias de lujo incomparables en el corazón del Caribe desde 2015. Tu escape perfecto nos espera.
            </p>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: 'Inicio', href: '#' },
                { label: 'Galería', href: '#gallery' },
                { label: 'Amenidades', href: '#' },
                { label: 'Ubicación', href: '#' }
              ].map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-300 hover:text-orange-400 transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Políticas */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Información Legal</h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: 'Términos de Servicio', href: '#' },
                { label: 'Política de Privacidad', href: '#' },
                { label: 'Política de Cancelación', href: '#' },
                { label: 'Contacto', href: '#contact' }
              ].map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-300 hover:text-orange-400 transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto rápido */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contacto Rápido</h4>
            <p className="text-gray-300 text-sm mb-2">
              <span className="font-semibold">Email:</span><br />
              info@villaparadise.com
            </p>
            <p className="text-gray-300 text-sm mb-4">
              <span className="font-semibold">Teléfono:</span><br />
              +1 (555) 123-4567
            </p>
            <p className="text-gray-300 text-sm">
              <span className="font-semibold">Ubicación:</span><br />
              Playa del Carmen, Quintana Roo, México
            </p>
          </div>
        </div>

        {/* Línea divisoria */}
        <div className="border-t border-gray-700 py-8">
          <div className="max-w-7xl mx-auto">
            {/* Redes sociales */}
            <div className="flex items-center justify-center gap-4 mb-6">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center hover:bg-orange-600 transition-colors"
                    aria-label={social.label}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>

            {/* Copyright */}
            <div className="text-center text-gray-400 text-sm">
              <p className="mb-2">
                © {currentYear} Villa Paradise. Todos los derechos reservados.
              </p>
              <p className="flex items-center justify-center gap-1">
                Diseñado con <RiHeartFill size={14} className="text-orange-400" /> en el Caribe
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Sección premium */}
      <div className="bg-black/30 py-6 text-center text-gray-300 text-sm">
        <p>
          Propiedad certificada de Lujo • Registro: VRP-2024-001 • Cumplimiento de estándares internacionales
        </p>
      </div>
    </footer>
  );
}
