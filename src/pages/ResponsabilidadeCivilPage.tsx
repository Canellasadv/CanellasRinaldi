import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, User, Car, Stethoscope, FileX, AlertTriangle, MessageSquare } from 'lucide-react';

const ResponsabilidadeCivilPage = () => {

  const areas = [
    {
      id: 1,
      title: "Acidentes de Trânsito",
      description: "Atuação em pedidos de indenização por danos materiais, morais e corporais decorrentes de acidentes de trânsito.",
      icon: Car
    },
    {
      id: 2,
      title: "Erro Médico e Falhas na Saúde",
      description: "Defendemos clientes que sofreram com negligência, imprudência ou imperícia médica, exigindo reparação integral.",
      icon: Stethoscope
    },
    {
      id: 3,
      title: "Falhas Contratuais",
      description: "Representamos clientes prejudicados por descumprimento de contratos, pleiteando indenização pelos prejuízos sofridos.",
      icon: FileX
    },
    {
      id: 4,
      title: "Defeitos em Produtos e Serviços",
      description: "Reparação por danos causados ao consumidor em decorrência de falhas ou defeitos em produtos e serviços.",
      icon: AlertTriangle
    },
    {
      id: 5,
      title: "Responsabilidade Extracontratual",
      description: "Demandas de indenização decorrentes de situações em que há dever de reparar, mesmo sem vínculo contratual entre as partes.",
      icon: User
    }
  ];

  const handleWhatsApp = (area: string) => {
    const phone = "5521968929890";
    const message = `Olá! Tenho interesse em ${area} - Responsabilidade Civil. Gostaria de mais informações.`;
    const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleGeneralContact = () => {
    const phone = "5521968929890";
    const message = "Olá! Tenho interesse em Responsabilidade Civil. Gostaria de agendar uma consulta.";
    const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <Link
            to="/"
            className="flex items-center space-x-2 text-blue-100 hover:text-white transition-colors duration-300 mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Voltar ao início</span>
          </Link>
          
          <div className="text-center">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <User className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Responsabilidade Civil
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Demandas de indenização por danos morais e materiais em diversas situações
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8 mb-12 border border-blue-100">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg flex items-center justify-center mx-auto mb-6">
                <User className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-semibold text-[#063a7c] mb-6">
                Nossa Atuação em Responsabilidade Civil
              </h2>
            </div>
            <div className="text-center md:text-left">
              <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                Atuamos em demandas de responsabilidade civil, buscando a reparação integral de danos morais e materiais sofridos por nossos clientes. Nossa experiência abrange desde acidentes de trânsito até casos complexos de erro médico e falhas contratuais.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8 text-lg">
                Nosso objetivo é garantir que você receba a justa indenização pelos prejuízos sofridos, sempre com base em análise técnica criteriosa e estratégia jurídica eficaz.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {areas.slice(0, 3).map((area) => {
              const IconComponent = area.icon;
              return (
                <div 
                  key={area.id}
                  className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-blue-100"
                >
                  <div className="p-8">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-blue-800 rounded-full flex items-center justify-center mb-6">
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-[#063a7c] mb-4">
                      {area.title}
                    </h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {area.description}
                    </p>
                    <button 
                      onClick={() => handleWhatsApp(area.title)}
                      className="w-full bg-[#063a7c] hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105"
                    >
                      Solicitar Consulta
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:max-w-4xl lg:mx-auto">
            {areas.slice(3).map((area) => {
              const IconComponent = area.icon;
              return (
                <div 
                  key={area.id}
                  className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-blue-100"
                >
                  <div className="p-8">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-blue-800 rounded-full flex items-center justify-center mb-6">
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-[#063a7c] mb-4">
                      {area.title}
                    </h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {area.description}
                    </p>
                    <button 
                      onClick={() => handleWhatsApp(area.title)}
                      className="w-full bg-[#063a7c] hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105"
                    >
                      Solicitar Consulta
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* General Contact CTA */}
          <div className="text-center mt-16">
            <div className="bg-gradient-to-r from-[#063a7c] to-blue-600 rounded-xl p-8 text-white">
              <MessageSquare className="w-16 h-16 mx-auto mb-4 text-blue-100" />
              <h3 className="text-2xl font-semibold mb-4">
                Precisa de Reparação por Danos?
              </h3>
              <p className="text-blue-100 mb-6 text-lg">
                Entre em contato conosco para uma consulta personalizada
              </p>
              <button 
                onClick={handleGeneralContact}
                className="bg-white text-[#063a7c] hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Falar no WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResponsabilidadeCivilPage;