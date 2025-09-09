import React from 'react';
import { Globe, MessageCircle, DollarSign, Lock } from 'lucide-react';

const Differentials = () => {
  const differentials = [
    {
      id: 1,
      title: "Atendimento Online e Presencial",
      description: "Atendimento personalizado em todo o Brasil, presencial ou remoto.",
      icon: Globe
    },
    {
      id: 2,
      title: "Comunicação Clara e Objetiva",
      description: "Explicações claras sobre o andamento do seu processo.",
      icon: MessageCircle
    },
    {
      id: 3,
      title: "Honorários Transparentes",
      description: "Definição clara dos valores de forma justa.",
      icon: DollarSign
    },
    {
      id: 4,
      title: "Sigilo Absoluto",
      description: "Respeito total à confidencialidade dos seus dados.",
      icon: Lock
    }
  ];

  return (
    <section id="sobre" className="py-20 bg-gradient-to-br from-[#063a7c] to-blue-800">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Por que escolher a Canellas Rinaldi Advocacia?
          </h2>
          <p className="text-lg text-blue-100 max-w-3xl mx-auto">
            Nossa experiência e dedicação garantem o melhor resultado para seu caso
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {differentials.map((item) => {
            const IconComponent = item.icon;
            return (
              <div 
                key={item.id}
                className="text-center group hover:transform hover:scale-105 transition-all duration-300"
              >
                <div className="w-20 h-20 bg-[#063a7c] rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-700 transition-colors duration-300 shadow-lg">
                  <IconComponent className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">
                  {item.title}
                </h3>
                <p className="text-blue-100 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Differentials;