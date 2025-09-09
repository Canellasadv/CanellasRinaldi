import React from 'react';

const TeamSection = () => {
  const team = [
    {
      id: 1,
      name: "Luis Eduardo Canellas Rinaldi",
      role: "Advogado",
      registration: "OABRJ nº 160793",
      image: "https://i.ibb.co/PZf0cS4Y/correta-1.jpg",
      description: "Fundador do escritório, com vasta experiência em Direito Previdenciário, do Consumidor, Imobiliário e Criminal."
    },
    {
      id: 2,
      name: "Samuel Teixeira Martins Junior",
      role: "Consultor de Gestão Pública",
      registration: "CRA/RJ nº 03-06237",
      image: "https://i.ibb.co/9KjzpVv/correta-2.jpg",
      description: "Especializado em assessoria e consultoria em Gestão Pública e Privada, estratégia para pessoa jurídica pública e privada, órgãos públicos com foco em eficiência e conformidade regulatória. Negócios Contábeis - CRC/TCRJ 076.514. Assessoria e Consultoria Empresarial. Negócios de Transações Imobiliária – CRECI/RJ 058.831. Assessoria e Consultoria. Estagiário de Direito – inscrito na 3ª Subseção da Ordem dos Advogados do Brasil sob o nº 224.277-E."
    }
  ];

  return (
    <section id="equipe" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#063a7c] mb-4">
            Nossa Equipe
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Profissionais experientes e dedicados ao seu sucesso
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {team.map((member) => {
              return (
                <div 
                  key={member.id}
                  className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-blue-100 group"
                >
                  <div className="p-8 text-center">
                    {/* Profile Image */}
                    <div className="relative mb-6">
                      <img 
                        src={member.image} 
                        alt={member.name}
                        className="w-32 h-32 rounded-full object-cover mx-auto border-4 border-[#063a7c] border-opacity-20 group-hover:border-opacity-40 transition-all duration-300"
                      />
                    </div>

                    {/* Professional Info */}
                    <h3 className="text-xl font-bold text-[#063a7c] mb-2">
                      {member.name}
                    </h3>
                    <p className="text-blue-600 font-semibold mb-1">
                      {member.role}
                    </p>
                    <p className="text-gray-500 text-sm mb-4 font-medium">
                      {member.registration}
                    </p>
                    
                    {/* Description */}
                    <p className="text-gray-600 leading-relaxed mb-6 text-sm">
                      {member.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default TeamSection;