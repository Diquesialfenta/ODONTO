
import React from 'react';
import { motion } from 'framer-motion';
import { getWhatsAppLink } from '../constants';

interface Service {
  id: string;
  name: string;
  icon: React.ReactNode;
}

const services: Service[] = [
  { id: 'odontopediatria', name: 'Odontopediatría', icon: <path d="M12 16c2.5 0 4.5-2 4.5-4.5S14.5 7 12 7s-4.5 2-4.5 4.5 2 4.5 4.5 4.5z" strokeLinecap="round" /> },
  { id: 'rehabilitacion', name: 'Rehabilitación Oral', icon: <path d="M7 8c0-2.5 2-4.5 5-4.5s5 2 5 4.5v3c0 3.5-2 6-5 6s-5-2.5-5-6V8z" strokeLinecap="round" /> },
  { id: 'cirugias', name: 'Cirugías', icon: <path d="M19.5 4.5L9 15l-1 4 4-1L22.5 7.5l-3-3z" strokeLinecap="round" strokeLinejoin="round" /> },
  { id: 'periodoncia', name: 'Periodoncia', icon: <path d="M12 4c-3 0-5 2-5 5.5 0 4 3 6 5 9 2-3 5-5 5-9 0-3.5-2-5.5-5-5.5z" strokeLinecap="round" /> },
  { id: 'coronas', name: 'Coronas Estéticas', icon: <path d="M12 18c-3.5 0-5.5-2.5-5.5-6.5V9c0-3 2.5-5 5.5-5s5.5 2 5.5 5v2.5c0 4-2 6.5-5.5 6.5z" strokeLinecap="round" /> },
  { id: 'protesis', name: 'Prótesis Dental', icon: <path d="M4 11c0-4 3.5-6 8-6s8 2 8 6v2c0 4-3.5 6-8 6s-8-2-8-6v-2z" strokeLinecap="round" /> },
  { id: 'endodoncia', name: 'Endodoncia', icon: <path d="M12 4c-3 0-5 2.5-5 6s2.5 5 5 8 5-4.5 5-8-2-6-5-6z" strokeLinecap="round" /> },
  { id: 'carillas', name: 'Carillas Estéticas', icon: <path d="M12 21c5-2 7-7 7-11V6l-7-3-7 3v4c0 4 2 9 7 11z" strokeLinecap="round" strokeLinejoin="round" /> },
  { id: 'blanqueamiento', name: 'Blanqueamiento Láser', icon: <path d="M12 20s5-3 5-8.5c0-3-2-5.5-5-5.5s-5 2.5-5 5.5c0 5.5 5 8.5 5 8.5z" strokeLinecap="round" /> },
  { id: 'implantes', name: 'Implantes Estéticos', icon: <path d="M7.5 10c0-3 2-5 4.5-5s4.5 2 4.5 5v1c0 2-1.5 3-4.5 3s-4.5-1-4.5-3v-1z" strokeLinecap="round" /> },
  { id: 'ortodoncia', name: 'Ortodoncia Acelerada', icon: <path d="M3 12c3 1 7 1 10 0s6-1 8 0" strokeLinecap="round" /> },
  { id: 'dtm', name: 'DTM', icon: <path d="M16 5c-2-1-6-1-8 0-3 1-4 4-4 7 0 5 4 8 8 8s8-3 8-8c0-3-1-6-4-7z" strokeLinecap="round" /> },
];

const Services: React.FC = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };

  return (
    <section id="especialidades" className="py-32 bg-[#f8fbff] relative">
      <div className="container mx-auto px-4 md:px-12 relative z-10">
        <div className="flex flex-col xl:flex-row gap-20 items-start">
          
          {/* Lado Izquierdo: Titulado y Contexto */}
          <div className="w-full xl:w-1/3 sticky top-32">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-primary font-black text-sm tracking-[0.4em] mb-6 uppercase flex items-center">
                <span className="w-12 h-[2px] bg-primary mr-4"></span>
                NUESTROS SERVICIOS
              </h3>
              <h2 className="text-4xl md:text-5xl font-black text-[#1a2d5e] leading-[1.1] mb-8 tracking-tighter">
                Tecnología dental de <br />
                <span className="gradient-text">Máxima Precisión.</span>
              </h2>
              <p className="text-slate-500 text-lg mb-10 leading-relaxed font-medium">
                Ofrecemos una gama completa de especialidades clínicas, respaldadas por un equipo de expertos comprometidos con la excelencia técnica.
              </p>
              
              <div className="hidden xl:block">
                <div className="p-8 bg-white rounded-[32px] border border-slate-100 shadow-xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-bl-full transform translate-x-8 -translate-y-8 transition-transform group-hover:scale-110"></div>
                  <h4 className="text-sm font-black text-[#1a2d5e] mb-2 uppercase tracking-widest">¿Necesitas ayuda?</h4>
                  <p className="text-xs text-slate-400 mb-6">Recibe asesoría gratuita inmediata sobre el tratamiento que necesitas.</p>
                  <a href={getWhatsAppLink("Hola Odóntika, necesito asesoría sobre sus servicios.")} target="_blank" className="text-primary font-bold text-sm flex items-center space-x-2 group">
                    <span>Hablar con un experto</span>
                    <svg className="w-4 h-4 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeWidth="2"/></svg>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Lado Derecho: Cuadrícula de Servicios */}
          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="w-full xl:w-2/3"
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
              {services.map((service) => (
                <motion.a
                  key={service.id}
                  variants={item}
                  whileHover={{ y: -10 }}
                  href={getWhatsAppLink(`Hola Odóntika, me gustaría recibir información sobre el servicio de ${service.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white p-8 rounded-[32px] border border-slate-100 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 flex flex-col items-center text-center group"
                >
                  <div className="w-16 h-16 bg-[#f0f9fa] rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary transition-all duration-500 shadow-sm">
                    <svg 
                      viewBox="0 0 24 24" 
                      className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-500"
                      fill="none" stroke="currentColor" strokeWidth="1.5"
                    >
                      {service.icon}
                    </svg>
                  </div>
                  <span className="text-xs font-black text-[#1a2d5e] uppercase tracking-widest group-hover:text-primary transition-colors">
                    {service.name}
                  </span>
                </motion.a>
              ))}
            </div>

            {/* Emergency CTA */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="mt-12 p-8 bg-[#1a2d5e] rounded-[40px] shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-full bg-primary/5 -skew-x-12 transform translate-x-1/2"></div>
              <div className="relative z-10 text-center md:text-left">
                <p className="text-primary font-bold text-xs tracking-widest uppercase mb-1">Servicio 24/7</p>
                <h4 className="text-2xl font-black text-white tracking-tight">Emergencias Dentales</h4>
                <p className="text-white/60 text-sm">Prioridad absoluta para dolor agudo o accidentes.</p>
              </div>
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={getWhatsAppLink("¡EMERGENCIA! Necesito atención dental urgente.")}
                target="_blank"
                className="relative z-10 bg-primary text-white px-10 py-4 rounded-2xl font-black text-xs tracking-[0.2em] shadow-xl hover:bg-primary-dark transition-all"
              >
                URGENCIAS
              </motion.a>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Services;
