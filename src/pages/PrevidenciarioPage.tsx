import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Scale, Heart, AlertTriangle, FileText, Users, MessageSquare, HandHeart } from 'lucide-react';

const PrevidenciarioPage = () => {

  const areas = [
    {
      id: 1,
      title: "Aposentadorias",
      description: "Atuação em todas as modalidades de aposentadoria: por idade, tempo de contribuição, especial e da pessoa com deficiência. Buscamos garantir que o cliente receba o benefício mais vantajoso, incluindo o reconhecimento de tempo especial, rural e períodos não contabilizados.",
      icon: Scale
    },
    {
      id: 2,
      title: "Auxílio-Doença",
      description: "Defendemos segurados em casos de incapacidade temporária para o trabalho, atuando em pedidos de concessão, restabelecimento de benefício cessado indevidamente e conversão em aposentadoria por invalidez quando necessário.",
      icon: Heart
    },
    {
      id: 3,
      title: "Auxílio-Acidente",
      description: "Atuamos para garantir o direito ao benefício indenizatório devido ao segurado que sofreu redução parcial e permanente da capacidade laboral, seja por acidente de trabalho ou de qualquer natureza.",
      icon: AlertTriangle
    },
    {
      id: 4,
      title: "Isenção e Restituição de IR",
      description: "Aposentados e pensionistas diagnosticados com doenças graves previstas em lei têm direito à isenção de Imposto de Renda. Atuamos tanto no reconhecimento administrativo quanto na restituição de valores já pagos indevidamente.",
      icon: FileText
    },
    {
      id: 5,
      title: "BPC/LOAS",
      description: "O Benefício de Prestação Continuada garante um salário mínimo mensal a idosos e pessoas com deficiência em situação de vulnerabilidade social. Atuamos em pedidos e recursos administrativos e também em ações judiciais, assegurando o respeito ao direito constitucional à dignidade.",
      icon: HandHeart
    },
    {
      id: 6,
      title: "Planejamento Previdenciário",
      description: "Prestamos consultoria personalizada para que o cliente conheça com antecedência todas as possibilidades de aposentadoria, escolhendo a forma mais vantajosa e segura de requerer o benefício.",
      icon: Users
    }
  ];

  const handleWhatsApp = (area: string) => {
    const phone = "5521968929890";
    const message = `Olá! Tenho interesse em ${area} - Direito Previdenciário. Gostaria de mais informações.`;
    const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleGeneralContact = () => {
    const phone = "5521968929890";
    const message = "Olá! Tenho interesse em Direito Previdenciário. Gostaria de agendar uma consulta.";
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
              <Scale className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Direito Previdenciário
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Especialistas em benefícios previdenciários, aposentadorias e planejamento para o futuro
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
                <Scale className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-semibold text-[#063a7c] mb-6">
                Nossa Atuação em Direito Previdenciário
              </h2>
            </div>
            <div className="text-center md:text-left">
              <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                Atuamos em todas as modalidades de benefícios previdenciários, desde aposentadorias até auxílios e planejamento estratégico. Nossa experiência garante que você receba o melhor benefício possível.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8 text-lg">
                Oferecemos consultoria personalizada e acompanhamento completo em todas as fases do processo, sempre buscando a solução mais vantajosa para cada cliente.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {areas.map((area) => {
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
                Precisa de Orientação Previdenciária?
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

export default PrevidenciarioPage;