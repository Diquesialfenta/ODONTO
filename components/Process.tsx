
import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { value: "1000+", label: "Atenciones", sub: "REALIZADAS" },
  { value: "11+", label: "Años", sub: "EXPERIENCIA" },
  { value: "1000+", label: "Clientes", sub: "FELICES" }
];

const steps = [
  {
    num: "01",
    title: "Agendar Cita",
    desc: "Coordina tu primera visita vía WhatsApp o llamada.",
    img: "https://images.unsplash.com/photo-1557200134-90327ee9fafa?q=80&w=400&auto=format&fit=crop"
  },
  {
    num: "02",
    title: "Evaluación",
    desc: "Diagnóstico completo con tecnología digital.",
    img: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=400&auto=format&fit=crop"
  },
  {
    num: "03",
    title: "Tratamiento",
    desc: "Ejecución precisa con especialistas certificados.",
    img: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=400&auto=format&fit=crop"
  },
  {
    num: "04",
    title: "Resultados",
    desc: "Disfruta de tu nueva sonrisa de por vida.",
    img: "https://images.unsplash.com/photo-1593059818632-d7b88951d107?q=80&w=400&auto=format&fit=crop"
  }
];

const Process: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Premium Stats Banner */}
      <section className="relative py-24 bg-[#1a2d5e] overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/10 -skew-x-12 translate-x-20"></div>
        <div className="container mx-auto px-4 md:px-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
            {stats.map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col items-center justify-center text-white group"
              >
                <div className="text-7xl lg:text-8xl font-black tracking-tighter text-primary mb-2 group-hover:scale-110 transition-transform duration-500">
                  {stat.value}
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-xl font-bold tracking-tight">{stat.label}</span>
                  <span className="text-[10px] font-black tracking-[0.4em] opacity-40 uppercase">{stat.sub}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Simple Process Section */}
      <section id="tratamientos" className="py-32 bg-white relative overflow-hidden">
        {/* Decorative background shape */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-5">
           <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 100 C 20 0 50 0 100 100 Z" fill="#00A3AD" /></svg>
        </div>

        <div className="container mx-auto px-4 md:px-12 relative z-10">
          <div className="text-center mb-24">
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-primary font-black text-sm tracking-[0.4em] mb-6 uppercase"
            >
              PASO A PASO
            </motion.h3>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-6xl font-black text-[#1a2d5e] mb-8 tracking-tighter"
            >
              Calidad de <span className="text-primary italic">Principio a Fin.</span>
            </h2>
            <p className="max-w-2xl mx-auto text-slate-500 text-lg font-medium leading-relaxed">
              Simplificamos el camino hacia tu sonrisa ideal con un protocolo clínico optimizado para tu comodidad y seguridad.
            </p>
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 relative">
            {/* Connecting line for desktop */}
            <div className="hidden lg:block absolute top-[110px] left-[15%] right-[15%] h-[2px] bg-slate-100 -z-10">
               <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                transition={{ duration: 1.5, delay: 0.5 }}
                className="h-full bg-primary/30"
               ></motion.div>
            </div>

            {steps.map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: idx * 0.2 }}
                className="flex flex-col items-center group"
              >
                <div className="relative mb-10">
                  <div className="w-56 h-56 rounded-[50px] overflow-hidden border-8 border-white shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)] group-hover:rotate-6 group-hover:scale-105 transition-all duration-700">
                    <img src={step.img} alt={step.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-[#1a2d5e] text-white rounded-2xl flex items-center justify-center font-black text-xl shadow-xl group-hover:bg-primary transition-colors duration-500">
                    {step.num}
                  </div>
                </div>

                <div className="text-center px-4">
                  <h4 className="text-2xl font-black text-[#1a2d5e] mb-3 group-hover:text-primary transition-colors tracking-tight">
                    {step.title}
                  </h4>
                  <p className="text-slate-500 text-sm font-medium leading-relaxed opacity-80">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mt-24 flex flex-col items-center"
          >
             <div className="w-20 h-20 bg-[#f0f9fa] rounded-full flex items-center justify-center text-primary animate-bounce shadow-inner">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/></svg>
             </div>
             <p className="mt-6 text-[10px] font-black tracking-[0.5em] text-slate-300 uppercase">Explora Más</p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Process;
