import React from 'react';
import { MapPin, Phone, Mail, MessageSquare } from 'lucide-react';

const ContactSection = () => {
  const handleWhatsAppDirect = () => {
    const phone = "5521968929890";
    const message = "Olá! Gostaria de solicitar um orçamento para serviços jurídicos.";
    const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleEmail = () => {
    window.location.href = 'mailto:canellasrinaldiassociados@gmail.com';
  };

  const handlePhone = () => {
    const phone = "5521968929890";
    const message = "Olá! Gostaria de mais informações sobre os serviços jurídicos.";
    const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="contato" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#063a7c] mb-4">
            Entre em Contato
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Estamos prontos para ajudar você. Entre em contato conosco agora mesmo.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* WhatsApp CTA */}
            <div className="bg-green-50 border-2 border-green-200 rounded-xl p-8">
              <div className="text-center">
                <MessageSquare className="w-16 h-16 text-green-600 mx-auto mb-6" />
                <h3 className="text-2xl font-semibold text-green-800 mb-4">
                  Atendimento Imediato
                </h3>
                <p className="text-green-700 mb-6 text-lg">
                  Solicite orçamento agora mesmo via WhatsApp
                </p>
                <button 
                  onClick={handleWhatsAppDirect}
                  className="bg-green-600 hover:bg-green-700 text-white font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 text-lg"
                >
                  Falar no WhatsApp
                </button>
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="text-2xl font-semibold text-[#063a7c] mb-6 text-center">
                Atendimento
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#063a7c] rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#063a7c] mb-2">Sede - Petrópolis</h4>
                    <p className="text-gray-600 text-sm">
                      Rua Teresa nº 608, loja 32<br />
                      Alto da Serra, Petrópolis – RJ<br />
                      CEP: 25.625-018
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#063a7c] rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#063a7c] mb-2">Filial - Rio de Janeiro</h4>
                    <p className="text-gray-600 text-sm">
                      Rua São José, nº 40, 4º andar - parte<br />
                      Centro - Rio de Janeiro, RJ<br />
                      CEP: 20010-020
                    </p>
                  </div>
                </div>

                <button 
                  onClick={handlePhone}
                  className="flex items-center space-x-3 text-gray-600 hover:text-[#063a7c] transition-colors duration-300 w-full"
                >
                  <div className="w-12 h-12 bg-[#063a7c] rounded-lg flex items-center justify-center">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-lg">+55 21 96892-9890</span>
                </button>

                <button 
                  onClick={handleEmail}
                  className="flex items-center space-x-3 text-gray-600 hover:text-[#063a7c] transition-colors duration-300 w-full text-sm"
                >
                  <div className="w-12 h-12 bg-[#063a7c] rounded-lg flex items-center justify-center">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <span>canellasrinaldiassociados@gmail.com</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;