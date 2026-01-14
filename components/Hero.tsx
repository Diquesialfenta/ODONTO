
import React from 'react';
import { motion } from 'framer-motion';
import { getWhatsAppLink } from '../constants';

const Hero: React.FC = () => {
  const contactLink = getWhatsAppLink("Hola Odóntika, me gustaría recibir información sobre Carillas Dentales Estéticas.");

  return (
    <section className="relative min-h-screen flex items-center bg-[#f8fbff] overflow-hidden pt-20">
      {/* Elementos Decorativos de Fondo */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent -skew-x-12 transform translate-x-20"></div>
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute top-1/4 left-10 w-64 h-64 bg-primary/10 rounded-full blur-[100px]"
      />
      
      <div className="container mx-auto px-4 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Right Content Section */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-3/5"
          >
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white rounded-full shadow-sm mb-8 border border-slate-100">
              <span className="flex h-2 w-2 rounded-full bg-primary animate-ping"></span>
              <h3 className="text-primary font-bold text-[10px] md:text-xs tracking-[0.2em] uppercase">
                Estética Dental de Clase Mundial
              </h3>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-[#1a2d5e] leading-[1] mb-8 tracking-tighter">
              Sonrisas que <br />
              <span className="gradient-text">Inspiran Vida.</span>
            </h1>
            
            <p className="text-slate-600 text-lg md:text-xl mb-12 leading-relaxed max-w-2xl font-medium opacity-90">
              Rediseñamos tu confianza a través de carillas estéticas y odontología avanzada. Tecnología de punta y arte dental unidos en una sola clínica.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-6">
              <motion.a
                whileHover={{ scale: 1.05, translateY: -5 }}
                whileTap={{ scale: 0.95 }}
                href={contactLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-12 py-5 bg-[#1a2d5e] text-white rounded-2xl font-bold text-sm tracking-widest shadow-2xl hover:bg-[#2c5282] transition-all flex items-center justify-center space-x-3"
              >
                <span>RESERVAR MI CITA</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </motion.a>
              
              <div className="flex items-center -space-x-4">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden shadow-md">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="Paciente" />
                  </div>
                ))}
                <div className="pl-6 flex flex-col">
                  <span className="text-xs font-bold text-[#1a2d5e]">+2,400 pacientes</span>
                  <div className="flex text-yellow-400">
                    {[1,2,3,4,5].map(i => <svg key={i} className="w-3 h-3 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>)}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Left: Image Section - Fixed higher and static */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="w-full lg:w-2/5 flex justify-center lg:justify-end relative lg:-mt-24"
          >
            <div className="relative">
              {/* Badge Flotante */}
              <motion.div 
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 1 }}
                className="absolute -left-12 top-1/2 bg-white p-4 rounded-3xl shadow-2xl z-20 border border-slate-50"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Resultados</p>
                    <p className="text-sm font-bold text-[#1a2d5e]">100% Naturales</p>
                  </div>
                </div>
              </motion.div>

              <div className="relative overflow-hidden rounded-[40px] shadow-[0_50px_100px_-20px_rgba(26,45,94,0.3)] border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop" 
                  alt="Sonrisa perfecta profesional"
                  className="w-[450px] h-[550px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a2d5e]/40 to-transparent"></div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Wave Divider */}
      <div className="custom-shape-divider-bottom">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="shape-fill"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
