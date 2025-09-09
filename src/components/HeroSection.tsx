import React from 'react';

const HeroSection = () => {
  const handleConsultation = () => {
    const phone = "5521968929890";
    const message = "Olá! Gostaria de agendar uma consulta jurídica.";
    const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://i.ibb.co/spwKd60P/Background-sess-o-1.png)',
        }}
      >
        <div className="absolute inset-0 bg-[#063a7c] bg-opacity-40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto mt-16">
        <h1 className="text-3xl md:text-5xl font-bold mb-6 animate-fade-in">
          CANELLAS RINALDI ADVOCACIA
        </h1>
        <p className="text-lg md:text-xl mb-8 font-light animate-fade-in-delay">
          atua com excelência e dedicação, oferecendo soluções jurídicas personalizadas e eficazes para proteger os direitos e interesses de seus clientes.
        </p>
        <button 
          onClick={handleConsultation}
          className="bg-[#063a7c] hover:bg-blue-700 text-white font-semibold py-4 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 shadow-lg animate-fade-in-delay-2"
        >
          Agende uma Consulta
        </button>
      </div>
    </section>
  );
};

export default HeroSection;