
import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section id="nosotros" className="py-32 relative bg-white overflow-hidden">
      {/* Patrones de Fondo */}
      <div className="absolute top-0 right-0 opacity-[0.03] pointer-events-none">
        <svg width="400" height="400" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="#00A3AD" strokeWidth="0.5" strokeDasharray="2 2"/></svg>
      </div>

      <div className="container mx-auto px-4 md:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-24">
          
          {/* Lado Derecho: Imagen y Decoración (Swap order for visual flow) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative z-10">
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl"></div>
              <div className="rounded-[40px] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] border-8 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1200&auto=format&fit=crop" 
                  alt="Equipo médico Odóntika" 
                  className="w-full h-[600px] object-cover"
                />
              </div>
              
              {/* Flotante Experience Card */}
              <motion.div 
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="absolute -bottom-10 -right-10 bg-[#1a2d5e] p-8 rounded-[32px] text-white shadow-2xl"
              >
                <div className="flex flex-col items-center text-center">
                  <span className="text-5xl font-black text-primary mb-1 tracking-tighter">10+</span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-80">Años de</span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-80 leading-none">Excelencia</span>
                </div>
              </motion.div>
            </div>
            
            {/* Spinning Decoration */}
            <div className="absolute -z-10 left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20">
                <div className="w-[500px] h-[500px] border-[1px] border-dashed border-primary rounded-full animate-[spin_60s_linear_infinite]"></div>
            </div>
          </motion.div>

          {/* Lado Izquierdo: Texto */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <div className="max-w-xl">
              <h3 className="text-primary font-black text-sm tracking-[0.4em] mb-6 uppercase flex items-center">
                <span className="w-12 h-[2px] bg-primary mr-4"></span>
                QUIÉNES SOMOS
              </h3>
              <h2 className="text-4xl md:text-6xl font-black text-[#1a2d5e] mb-10 leading-[1.1] tracking-tight">
                Comprometidos con tu <br />
                <span className="text-primary">Salud y Estética.</span>
              </h2>
              
              <div className="space-y-8 text-slate-600">
                <p className="text-xl font-bold text-[#1a2d5e] leading-relaxed border-l-4 border-primary pl-6 py-2">
                  Somos especialistas en crear sonrisas que transforman vidas, fusionando calidez humana con tecnología dental de última generación.
                </p>
                
                <p className="text-lg leading-relaxed text-slate-500 font-medium opacity-90">
                  En Odóntika, cada paciente es único. Nuestro objetivo es superar tus expectativas a través de diagnósticos precisos y tratamientos diseñados a medida.
                </p>
                
                <div className="grid grid-cols-2 gap-8 pt-6">
                  <div>
                    <h4 className="text-[#1a2d5e] font-black text-lg mb-2 tracking-tight">Misión</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">Elevar el estándar de salud dental en el Perú con tratamientos éticos y resultados garantizados.</p>
                  </div>
                  <div>
                    <h4 className="text-[#1a2d5e] font-black text-lg mb-2 tracking-tight">Visión</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">Ser la clínica líder reconocida por la innovación en estética dental y regeneración oral.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
