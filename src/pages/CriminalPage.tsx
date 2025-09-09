import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Gavel, MessageSquare, Shield, AlertTriangle, FileText, Users, Search } from 'lucide-react';

const CriminalPage = () => {

  const areas = [
    {
      id: 1,
      title: "Atuação Pré-Processual",
      description: "Acompanhamos clientes em delegacias, repartições policiais e procedimentos administrativos, inclusive junto à Receita Federal, visando evitar a instauração de processos criminais.",
      icon: Shield
    },
    {
      id: 2,
      title: "Prisões em Flagrante",
      description: "Defesa imediata em casos de prisão em flagrante, com atuação para relaxamento da prisão, liberdade provisória e preservação dos direitos do cliente.",
      icon: AlertTriangle
    },
    {
      id: 3,
      title: "Habeas Corpus",
      description: "Impetramos habeas corpus em casos de constrangimento ilegal, assegurando a liberdade e a garantia de direitos fundamentais.",
      icon: FileText
    },
    {
      id: 4,
      title: "Inquéritos Policiais",
      description: "Atuamos no acompanhamento de inquéritos, orientando o cliente durante a investigação e evitando abusos ou acusações indevidas.",
      icon: Search
    },
    {
      id: 5,
      title: "Processos Criminais",
      description: "Defesa técnica e estratégica em processos criminais, abrangendo crimes contra a pessoa, patrimônio, delitos de trânsito e infrações de menor potencial ofensivo.",
      icon: Gavel
    }
  ];

  const handleWhatsApp = (area: string) => {
    const phone = "5521968929890";
    const message = `Olá! Tenho interesse em ${area} - Direito Criminal. Gostaria de mais informações.`;
    const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleEmergencyContact = () => {
    const phone = "5521968929890";
    const message = "Olá! Preciso de defesa criminal urgente. Gostaria de mais informações.";
    const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleGeneralContact = () => {
    const phone = "5521968929890";
    const message = "Olá! Tenho interesse em Direito Criminal. Gostaria de agendar uma consulta.";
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
              <Gavel className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Direito Criminal
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Defesa técnica especializada em todas as fases do processo criminal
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
                <Gavel className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-semibold text-[#063a7c] mb-6">
                Nossa Atuação em Direito Criminal
              </h2>
            </div>
            <div className="text-center md:text-left">
              <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                Oferecemos defesa técnica especializada em todas as fases do processo criminal, desde a prevenção até a execução penal. Nossa atuação estratégica visa proteger os direitos fundamentais e garantir a ampla defesa.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8 text-lg">
                Trabalhamos com urgência e dedicação, especialmente em casos que envolvem prisão em flagrante e situações que exigem resposta imediata para preservar a liberdade do cliente.
              </p>
              
              {/* Emergency Contact */}
              <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 mb-8">
                <h3 className="text-xl font-semibold text-red-800 mb-4 text-center">
                  🚨 Atendimento de Emergência 24h
                </h3>
                <p className="text-red-700 text-center mb-4">
                  Em casos urgentes de prisão em flagrante ou necessidade de defesa imediata
                </p>
                <button 
                  onClick={handleEmergencyContact}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 text-lg"
                >
                  Preciso de Defesa Imediata
                </button>
              </div>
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
                Precisa de Defesa Criminal?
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

export default CriminalPage;