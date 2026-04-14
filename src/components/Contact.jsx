import { useState } from 'react';
import { RiMailLine, RiPhoneLine, RiChatSmileLine, RiSendPlaneLine } from 'react-icons/ri';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    guests: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí iría la lógica para enviar el formulario
    console.log('Formulario enviado:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        checkIn: '',
        checkOut: '',
        guests: '',
        message: ''
      });
    }, 3000);
  };

  return (
    <section id="contact" className="py-20 px-4 bg-linear-to-b from-white to-orange-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="section-title">Reserva Tu Experiencia</h2>
        <p className="section-subtitle">
          Contáctanos de la forma que prefieras. Nuestro equipo está disponible 24/7
        </p>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Información de contacto */}
          <div>
            <h3 className="text-2xl font-bold text-secondary mb-8">Ponerse en Contacto</h3>

            {/* Canales de contacto */}
            <div className="space-y-6 mb-8">
              {[
                {
                  icon: RiPhoneLine,
                  title: 'Llamar Directamente',
                  content: '+1 (555) 123-4567',
                  color: 'text-blue-500'
                },
                {
                  icon: RiMailLine,
                  title: 'Enviar Email',
                  content: 'info@villaparadise.com',
                  color: 'text-red-500'
                },
                {
                  icon: RiChatSmileLine,
                  title: 'WhatsApp Directo',
                  content: '+1 (555) 123-4567',
                  color: 'text-green-500'
                }
              ].map((channel, index) => {
                const Icon = channel.icon;
                return (
                  <div key={index} className="flex items-start gap-4 p-4 bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow">
                    <div className={`shrink-0 w-12 h-12 rounded-lg bg-opacity-10 flex items-center justify-center ${channel.color}`}>
                      <Icon className={`text-xl ${channel.color}`} />
                    </div>
                    <div>
                      <h4 className="font-bold text-secondary mb-1">{channel.title}</h4>
                      <p className="text-gray-600">{channel.content}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Acceso rápido a plataformas */}
            <div className="bg-linear-to-br from-orange-100 to-orange-50 rounded-2xl p-6 border border-orange-200">
              <h4 className="font-bold text-secondary mb-4">También disponible en:</h4>
              <div className="flex flex-wrap gap-3">
                <a href="#" className="px-4 py-2 bg-white rounded-full text-sm font-semibold text-orange-600 hover:bg-orange-50 transition-colors">
                  Airbnb
                </a>
                <a href="#" className="px-4 py-2 bg-white rounded-full text-sm font-semibold text-blue-600 hover:bg-blue-50 transition-colors">
                  Booking.com
                </a>
                <a href="#" className="px-4 py-2 bg-white rounded-full text-sm font-semibold text-purple-600 hover:bg-purple-50 transition-colors">
                  Vrbo
                </a>
              </div>
            </div>

            {/* Disponibilidad */}
            <div className="mt-8 p-6 bg-white rounded-2xl shadow-md">
              <h4 className="font-bold text-secondary mb-3">Disponibilidad</h4>
              <div className="space-y-2 text-sm text-gray-600">
                <p><span className="font-semibold">Lunes - Viernes:</span> 8:00 AM - 8:00 PM</p>
                <p><span className="font-semibold">Sábado - Domingo:</span> 10:00 AM - 10:00 PM</p>
                <p className="text-orange-600 font-semibold mt-3">🚨 Emergencias 24/7 disponibles</p>
              </div>
            </div>
          </div>

          {/* Formulario de contacto */}
          <div className="bg-white rounded-3xl p-8 shadow-xl sticky top-8">
            <h3 className="text-2xl font-bold text-secondary mb-6">Formulario de Solicitud</h3>

            {submitted && (
              <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg text-center font-semibold">
                ¡Mensaje enviado exitosamente! Nos pondremos en contacto pronto.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Nombre */}
              <div>
                <label className="block text-sm font-semibold text-secondary mb-2">Nombre Completo *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-200 transition"
                  placeholder="Tu nombre"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-secondary mb-2">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-200 transition"
                  placeholder="tu@email.com"
                />
              </div>

              {/* Teléfono */}
              <div>
                <label className="block text-sm font-semibold text-secondary mb-2">Teléfono</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-200 transition"
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              {/* Fechas */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-secondary mb-2">Check-in</label>
                  <input
                    type="date"
                    name="checkIn"
                    value={formData.checkIn}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-200 transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-secondary mb-2">Check-out</label>
                  <input
                    type="date"
                    name="checkOut"
                    value={formData.checkOut}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-200 transition"
                  />
                </div>
              </div>

              {/* Huéspedes */}
              <div>
                <label className="block text-sm font-semibold text-secondary mb-2">Número de Huéspedes</label>
                <select
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-200 transition"
                >
                  <option value="">Selecciona...</option>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                    <option key={num} value={num}>{num} {num === 1 ? 'huésped' : 'huéspedes'}</option>
                  ))}
                </select>
              </div>

              {/* Mensaje */}
              <div>
                <label className="block text-sm font-semibold text-secondary mb-2">Mensaje o Solicitud Especial</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-200 transition resize-none"
                  placeholder="Cuéntanos más sobre tu viaje..."
                />
              </div>

              {/* Botón envío */}
              <button
                type="submit"
                className="w-full btn-primary flex items-center justify-center gap-2"
              >
                <RiSendPlaneLine size={18} />
                Enviar Solicitud
              </button>

              <p className="text-xs text-gray-500 text-center">
                Nos comprometemos a responder dentro de 24 horas
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
