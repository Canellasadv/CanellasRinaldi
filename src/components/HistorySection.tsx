import React from 'react';
import { Scale } from 'lucide-react';

const HistorySection = () => {
  return (
    <section id="historia" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#063a7c] mb-4">
            Nossa História
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Uma trajetória construída com dedicação, ética e compromisso com a justiça
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Main Content Card */}
          <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-xl p-8 md:p-12 mb-12 border border-blue-100">
            <div className="text-center mb-12">
              <div className="w-20 h-20 bg-gradient-to-r from-[#063a7c] to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Scale className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-[#063a7c] mb-4">
                Tradição e Modernidade
              </h3>
            </div>
            
            <div className="space-y-8 text-center">
              <p className="text-gray-700 leading-relaxed text-lg">
                CANELLAS RINALDI Advocacia, surge inspirado em laço familiar, seguindo os passos do saudoso <strong className="text-[#063a7c]">RICARDO CANELLAS RINALDI</strong>, o qual iniciou a carreira como advogado, logo a seguir, chegou à Procuradoria do Estado do Rio de Janeiro. Nessa trajetória, <strong className="text-[#063a7c]">LUIS EDUARDO CANELLAS RINALDI</strong> ingressou na faculdade de Direito, estagiando e se formando advogado, sob o manto da experiência e adotando os princípios éticos ensinados por seu progenitor.
              </p>
              
              <p className="text-gray-700 leading-relaxed text-lg">
                Movido pelo desejo de perpetuar e honrar a memória de seu saudoso progenitor – <strong className="text-[#063a7c]">RICARDO CANELLAS RINALDI</strong> – que faleceu em 2006, atuando no mister da advocacia de forma autônoma, unindo a tradição e a modernidade tecnológica da área jurídica, com o proposito de oferecer atendimento personalizado e humano, sempre com objetivo de buscar melhores soluções para seus clientes, funda em 2025 a pessoa jurídica intitulada <strong className="text-[#063a7c]">CANELLAS RINALDI Advocacia</strong>.
              </p>
            </div>
          </div>

          {/* Values Section */}
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <h3 className="text-2xl font-semibold text-[#063a7c] mb-8 text-center">
              Nossos Valores Fundamentais
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-r from-[#063a7c] to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-white font-bold text-xl">C</span>
                </div>
                <h4 className="text-lg font-semibold text-[#063a7c] mb-2">Compromisso</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Dedicação total aos interesses e necessidades de nossos clientes
                </p>
              </div>
              <div className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-r from-[#063a7c] to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-white font-bold text-xl">R</span>
                </div>
                <h4 className="text-lg font-semibold text-[#063a7c] mb-2">Responsabilidade</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Atuação ética e responsável em todos os aspectos profissionais
                </p>
              </div>
              <div className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-r from-[#063a7c] to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-white font-bold text-xl">R</span>
                </div>
                <h4 className="text-lg font-semibold text-[#063a7c] mb-2">Respeito</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Tratamento digno e respeitoso com todos os nossos clientes
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HistorySection;