import React from 'react';
import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import HistorySection from './components/HistorySection';
import TeamSection from './components/TeamSection';
import PracticeAreas from './components/PracticeAreas';
import Differentials from './components/Differentials';
import ProcessSection from './components/ProcessSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import PrevidenciarioPage from './pages/PrevidenciarioPage';
import ConsumidorPage from './pages/ConsumidorPage';
import ImobiliarioPage from './pages/ImobiliarioPage';
import CriminalPage from './pages/CriminalPage';
import ResponsabilidadeCivilPage from './pages/ResponsabilidadeCivilPage';
import AssessoriaEmpresarialPage from './pages/AssessoriaEmpresarialPage';

const HomePage = () => (
  <>
    <HeroSection />
    <HistorySection />
    <TeamSection />
    <PracticeAreas />
    <Differentials />
    <ProcessSection />
    <TestimonialsSection />
    <ContactSection />
  </>
);

function App() {
  useEffect(() => {
    // Scroll to top when route changes
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/previdenciario" element={<PrevidenciarioPage />} />
        <Route path="/consumidor" element={<ConsumidorPage />} />
        <Route path="/imobiliario" element={<ImobiliarioPage />} />
        <Route path="/criminal" element={<CriminalPage />} />
        <Route path="/responsabilidade-civil" element={<ResponsabilidadeCivilPage />} />
        <Route path="/assessoria-empresarial" element={<AssessoriaEmpresarialPage />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;