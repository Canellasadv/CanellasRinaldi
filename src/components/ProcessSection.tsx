import React from 'react';
import { Calendar, Search, DollarSign, Gavel, Phone, Trophy } from 'lucide-react';

const ProcessSection = () => {
  const steps = [
    {
      id: 1,
      title: "Agendamento da Consulta Inicial",
      description: "Agende uma consulta inicial, onde vamos entender sua situação, suas necessidades e esclarecer todas as dúvidas. A consulta pode ser feita de forma online ou presencial.",
      icon: Calendar,
      cta: "Agende sua consulta agora"
    },
    {
      id: 2,
      title: "Análise e Diagnóstico Jurídico",
      description: "Após a consulta, nossa equipe realizará uma análise detalhada do seu caso e diagnosticará as melhores estratégias jurídicas para atendê-lo. Vamos apresentar um plano de ação claro e objetivo.",
      icon: Search
    },
    {
      id: 3,
      title: "Definição de Honorários",
      description: "Definimos de forma transparente os honorários do nosso escritório. O valor será acordado com você antes de iniciar qualquer procedimento, para que não haja surpresas.",
      icon: DollarSign
    },
    {
      id: 4,
      title: "Início do Processo Jurídico",
      description: "A partir da sua aprovação, iniciamos o processo jurídico conforme a estratégia definida. Durante todo o andamento, mantemos você informado sobre cada passo e evolução.",
      icon: Gavel
    },
    {
      id: 5,
      title: "Acompanhamento Contínuo",
      description: "Oferecemos acompanhamento contínuo, com atualizações regulares sobre o andamento do seu caso. Você pode entrar em contato conosco a qualquer momento para esclarecer dúvidas ou obter informações.",
      icon: Phone
    },
    {
      id: 6,
      title: "Conclusão e Resultados",
      description: "Após a conclusão do seu processo, garantimos que você receba os resultados esperados. Nosso compromisso é oferecer soluções eficazes para garantir seus direitos.",
      icon: Trophy
    }
  ];

  const handleCTA = () => {
    const phone = "5521968929890";
    const message = "Olá! Gostaria de agendar uma consulta inicial para discutir meu caso jurídico.";
    const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#063a7c] mb-4">
            Como Funciona o Nosso Atendimento?
          </h2>
          <h3 className="text-xl md:text-2xl font-semibold text-blue-600 mb-6">
            Passo a Passo para Resolver o Seu Caso
          </h3>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Abaixo, explicamos de forma simples e clara como funciona o processo de atendimento e resolução de seu caso na Canellas Rinaldi Advocacia. Nosso objetivo é garantir total transparência em cada etapa e que você se sinta confortável durante todo o processo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {steps.map((step) => {
            const IconComponent = step.icon;
            return (
              <div 
                key={step.id}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-[#063a7c] border-opacity-10 group relative overflow-hidden"
              >
                {/* Step Number */}
                <div className="absolute top-4 right-4 w-8 h-8 bg-[#063a7c] text-white rounded-full flex items-center justify-center text-sm font-bold">
                  {step.id}
                </div>
                
                <div className="p-8">
                  <div className="w-16 h-16 bg-gradient-to-r from-[#063a7c] to-blue-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#063a7c] mb-4">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 mb-6 text-base leading-relaxed">
                    {step.description}
                  </p>
                  {step.cta && (
                    <button 
                      onClick={handleCTA}
                      className="w-full bg-[#063a7c] hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105"
                    >
                      {step.cta}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Final CTA */}
        <div className="text-center">
          <button 
            onClick={handleCTA}
            className="bg-gradient-to-r from-[#063a7c] to-blue-600 hover:from-blue-700 hover:to-blue-700 text-white font-semibold py-4 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Pronto para iniciar seu caso?
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;