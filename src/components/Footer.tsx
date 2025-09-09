import React from 'react';
import { Phone, Mail, Linkedin } from 'lucide-react';

const Footer = () => {
  const handleContact = (type: 'phone' | 'email' | 'linkedin') => {
    switch (type) {
      case 'phone':
        const phone = "5521968929890";
        const message = "Olá! Gostaria de mais informações sobre os serviços jurídicos.";
        const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
        break;
      case 'email':
        window.location.href = 'mailto:canellasrinaldiassociados@gmail.com';
        break;
      case 'linkedin':
        // Replace with actual LinkedIn profile
        window.open('https://linkedin.com', '_blank');
        break;
    }
  };

  return (
    <footer className="bg-[#063a7c] text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <img 
                src="https://i.ibb.co/cSFD9qDp/nova-logo-ATUIALIZADA.png" 
                alt="Canellas Rinaldi Advocacia" 
                className="h-16 w-auto"
              />
            </div>
            <p className="text-gray-300 leading-relaxed">
              CANELLAS RINALDI ADVOCACIA - Escritório especializado em Direito Imobiliário, Consumidor, Previdenciário e Criminal, oferecendo atendimento personalizado e soluções jurídicas eficazes.
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold mb-4">Contato</h3>
            <div className="space-y-3">
              <button 
                onClick={() => handleContact('email')}
                className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors duration-300"
              >
                <Mail className="w-5 h-5" />
                <span>canellasrinaldiassociados@gmail.com</span>
              </button>
              <button 
                onClick={() => handleContact('phone')}
                className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors duration-300"
              >
                <Phone className="w-5 h-5" />
                <span>+55 21 96892-9890</span>
              </button>
            </div>
          </div>

          {/* Address */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold mb-4">Endereços</h3>
            <div className="mb-4">
              <h4 className="font-medium text-blue-200 mb-1">Sede - Petrópolis</h4>
              <p className="text-gray-300 text-sm">
                Rua Teresa nº 608, loja 32<br />
                Alto da Serra, Petrópolis – RJ<br />
                CEP: 25.625-018
              </p>
            </div>
            <div>
              <h4 className="font-medium text-blue-200 mb-1">Filial - Rio de Janeiro</h4>
              <p className="text-gray-300 text-sm">
                Rua São José, nº 40, 4º andar - parte<br />
                Centro - Rio de Janeiro, RJ<br />
                CEP: 20010-020
              </p>
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="border-t border-blue-600 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-300 text-sm mb-4 md:mb-0">
              © 2025 CANELLAS RINALDI ADVOCACIA. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;