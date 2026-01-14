
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import InfoCards from './components/InfoCards';
import About from './components/About';
import Services from './components/Services';
import Process from './components/Process';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-white">
      <Header />
      <main className="flex-grow">
        <Hero />
        <InfoCards />
        <About />
        <Services />
        <Process />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default App;
