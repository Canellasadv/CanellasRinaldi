import React from 'react';
import { Star, Quote } from 'lucide-react';

const TestimonialsSection = () => {
  const testimonials = [
    {
      id: 1,
      name: "Ana Paula Silva",
      case: "Direito do Consumidor",
      text: "Excelente atendimento! O Dr. Luis Eduardo me ajudou a resolver um problema complexo com meu plano de saúde. Profissionalismo e dedicação exemplares.",
      rating: 5,
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop"
    },
    {
      id: 2,
      name: "Maria Fernanda Santos",
      case: "Direito Previdenciário",
      text: "Consegui minha aposentadoria graças ao trabalho excepcional do Dr. Luis Eduardo. Processo rápido e transparente do início ao fim.",
      rating: 5,
      image: "https://i.ibb.co/gZJMrZQQ/depoimento.jpg"
    },
    {
      id: 3,
      name: "Mariana Costa",
      case: "Direito Imobiliário",
      text: "Orientação jurídica impecável na compra do meu primeiro imóvel. Dr. Luis Eduardo muito atencioso e conhecedor do mercado imobiliário.",
      rating: 5,
      image: "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop"
    },
    {
      id: 4,
      name: "João Henrique Lima",
      case: "Direito Criminal",
      text: "Em um momento difícil, o Dr. Luis Eduardo me deu todo o suporte necessário. Defesa técnica de altíssima qualidade e resultado positivo.",
      rating: 5,
      image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop"
    },
    {
      id: 5,
      name: "Fernanda Oliveira",
      case: "Direito do Consumidor",
      text: "Recuperei valores que achei que tinha perdido para sempre. Dr. Luis Eduardo dedicado e muito competente. Recomendo sem hesitar!",
      rating: 5,
      image: "https://i.ibb.co/0pTNCqDS/Depoimento.jpg"
    },
    {
      id: 6,
      name: "Roberto Almeida",
      case: "Direito Previdenciário",
      text: "Atendimento humanizado e resultados concretos. Consegui meu benefício previdenciário com a ajuda especializada do Dr. Luis Eduardo.",
      rating: 5,
      image: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop"
    }
  ];

  const handleContact = () => {
    const phone = "5521968929890";
    const message = "Olá! Vi os depoimentos no site e gostaria de uma consulta jurídica.";
    const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="depoimentos" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#063a7c] mb-4">
            O que Nossos Clientes Dizem
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Depoimentos reais de clientes que confiaram em nossos serviços jurídicos
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-8 relative group"
            >
              {/* Quote Icon */}
              <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                <Quote className="w-12 h-12 text-[#063a7c]" />
              </div>

              {/* Client Photo */}
              <div className="flex items-center mb-6">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover mr-4 border-2 border-[#063a7c] border-opacity-20"
                />
                <div>
                  <h3 className="text-lg font-semibold text-[#063a7c]">
                    {testimonial.name}
                  </h3>
                  <p className="text-sm text-blue-600 font-medium">
                    {testimonial.case}
                  </p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, index) => (
                  <Star 
                    key={index} 
                    className="w-5 h-5 text-yellow-400 fill-current" 
                  />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-600 leading-relaxed italic">
                "{testimonial.text}"
              </p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-[#063a7c] rounded-xl p-8 text-white">
            <h3 className="text-2xl font-semibold mb-4">
              Seja o Próximo Cliente Satisfeito
            </h3>
            <p className="text-blue-100 mb-6 text-lg">
              Junte-se aos nossos clientes que já conquistaram seus direitos
            </p>
            <button 
              onClick={handleContact}
              className="bg-white text-[#063a7c] hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              Solicitar Consulta Gratuita
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;