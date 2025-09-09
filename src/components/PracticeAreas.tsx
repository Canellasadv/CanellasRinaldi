import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, Shield, Home, Gavel, User, Briefcase } from 'lucide-react';

const PracticeAreas = () => {

  const areas = [
    {
      id: 1,
      title: "Direito do Consumidor",
      description: "Defesa em casos de planos de saúde, negativação indevida, negativa de tratamento, vícios ocultos e acidentes de consumo, garantindo reparação e equilíbrio nas relações de consumo.",
      icon: Shield,
      path: "/consumidor",
      gradient: "from-blue-600 to-blue-800"
    },
    {
      id: 2,
      title: "Direito Previdenciário",
      description: "Atuação em aposentadorias, auxílio-doença, auxílio-acidente, pedidos de BPC/LOAS, isenção e restituição de IR e planejamento previdenciário, assegurando o acesso a benefícios e a proteção social.",
      icon: Scale,
      path: "/previdenciario",
      gradient: "from-blue-600 to-blue-800"
    },
    {
      id: 3,
      title: "Direito Imobiliário",
      description: "Consultoria e representação em compra, venda, locação e regularização de imóveis, bem como em disputas possessórias, condominiais e de propriedade, oferecendo segurança jurídica patrimonial.",
      icon: Home,
      path: "/imobiliario",
      gradient: "from-blue-600 to-blue-800"
    },
    {
      id: 4,
      title: "Direito Criminal",
      description: "Defesa desde a fase pré-processual em delegacias e repartições, até o processo criminal, com atuação em prisões em flagrante, habeas corpus e inquéritos policiais.",
      icon: Gavel,
      path: "/criminal",
      gradient: "from-blue-600 to-blue-800"
    },
    {
      id: 5,
      title: "Responsabilidade Civil",
      description: "Demandas de indenização por danos morais e materiais em acidentes de trânsito, erros médicos, falhas contratuais e defeitos em produtos ou serviços.",
      icon: User,
      path: "/responsabilidade-civil",
      gradient: "from-blue-600 to-blue-800"
    },
    {
      id: 6,
      title: "Assessoria e Consultoria Jurídica para Empresas",
      description: "Suporte preventivo e contencioso, com elaboração de contratos, recuperação de créditos e gestão de passivos, garantindo segurança jurídica e fortalecimento do negócio.",
      icon: Briefcase,
      path: "/assessoria-empresarial",
      gradient: "from-blue-600 to-blue-800"
    }
  ];

  const handleNavigation = (path: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      window.location.href = path;
    }, 300);
  };

  return (
    <section id="areas-atuacao" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#063a7c] mb-4">
            Áreas de Atuação
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Oferecemos serviços jurídicos especializados com excelência e dedicação exclusiva
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {areas.map((area) => {
            const IconComponent = area.icon;
            return (
              <button
                onClick={() => handleNavigation(area.path)}
                key={area.id}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group border border-gray-100 w-full text-left"
              >
                <div className="p-8 text-center">
                  <div className={`w-20 h-20 bg-gradient-to-r ${area.gradient} rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <IconComponent className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#063a7c] mb-4">
                    {area.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {area.description}
                  </p>
                  <div className="inline-flex items-center text-[#063a7c] font-medium group-hover:text-blue-700 transition-colors duration-300">
                    <span>Saiba mais</span>
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PracticeAreas;