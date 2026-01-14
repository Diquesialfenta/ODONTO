
import React from 'react';
import { motion } from 'framer-motion';
import { getWhatsAppLink } from '../constants';

const InfoCards: React.FC = () => {
  const contactLink = getWhatsAppLink("Hola, deseo realizar una consulta general.");
  const appointmentLink = getWhatsAppLink("Hola, quiero separar una cita médica.");

  const cards = [
    {
      title: "Contáctanos",
      desc: "Te atenderemos con la calidad y eficiencia que nos caracteriza en cada visita.",
      link: contactLink,
      btn: "CONTACTAR",
      color: "bg-[#00A3AD]",
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    },
    {
      title: "Separa tu Cita",
      desc: "Agenda tu evaluación personalizada en línea. Rápido, seguro y desde tu móvil.",
      link: appointmentLink,
      btn: "SEPARAR CITA",
      color: "bg-[#009299]",
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    }
  ];

  return (
    <section className="relative lg:-mt-32 z-30 container mx-auto px-4 md:px-12 pb-12">
      <div className="grid grid-cols-1 md:grid-cols-3 rounded-[32px] overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)]">
        
        {cards.map((card, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ scale: 1.02 }}
            className={`${card.color} p-10 text-white flex flex-col h-full border-r border-white/5`}
          >
            <div className="mb-8 w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {card.icon}
              </svg>
            </div>
            <h4 className="text-2xl font-extrabold mb-4 tracking-tight">{card.title}</h4>
            <p className="text-white/80 font-medium mb-10 leading-relaxed">
              {card.desc}
            </p>
            <a
              href={card.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex items-center space-x-2 bg-white text-primary px-8 py-3 text-xs font-black rounded-xl hover:bg-[#1a2d5e] hover:text-white transition-all shadow-lg"
            >
              <span>{card.btn}</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeWidth="3" /></svg>
            </a>
          </motion.div>
        ))}

        {/* Horario Card (Customized) */}
        <div className="bg-[#1a2d5e] p-10 text-white">
          <div className="flex items-center space-x-4 mb-8">
            <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h4 className="text-2xl font-extrabold tracking-tight">Horarios</h4>
          </div>
          <div className="space-y-5">
            {[
              { days: "Lun - Vie", hours: "9:00am - 8:00pm" },
              { days: "Sábados", hours: "9:00am - 1:00pm" },
              { days: "Domingos", hours: "Cerrado", accent: true }
            ].map((item, i) => (
              <div key={i} className={`flex justify-between items-center text-sm ${i !== 2 ? 'border-b border-white/10 pb-4' : ''}`}>
                <span className="font-bold opacity-70">{item.days}</span>
                <span className={`font-black ${item.accent ? 'text-primary' : ''}`}>{item.hours}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 flex items-center space-x-2 text-primary font-bold animate-pulse">
            <span className="w-2 h-2 rounded-full bg-primary"></span>
            <span className="text-[10px] tracking-widest uppercase">Atención Continua</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InfoCards;
