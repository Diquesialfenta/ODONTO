
import React from 'react';
import { NAVIGATION_LINKS, getWhatsAppLink } from '../constants';

const Footer: React.FC = () => {
  const whatsappCita = getWhatsAppLink("Hola Odóntika, me gustaría agendar una cita.");

  return (
    <footer id="contacto" className="bg-[#333c4d] text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-12">
        
        {/* Top Section: Logo and Socials */}
        <div className="flex flex-col md:flex-row items-center justify-between border-b border-white/10 pb-12 mb-12 gap-8">
          <div className="flex items-center space-x-3">
            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center p-2">
               <svg viewBox="0 0 24 24" className="w-10 h-10 text-[#333c4d]" fill="currentColor">
                <path d="M12,2C10.34,2,9,3.34,9,5c0,1.4,0.96,2.57,2.25,2.91C11.16,9.14,10,10,8.5,10c-1.93,0-3.5-1.57-3.5-3.5S6.57,3,8.5,3 C9.33,3,10,2.33,10,1.5S9.33,0,8.5,0C5.46,0,3,2.46,3,5.5S5.46,11,8.5,11c1.23,0,2.36-0.41,3.25-1.1c0.16,2.25,1.75,4.1,4.25,4.1 c0.55,0,1,0.45,1,1s-0.45,1-1,1c-3.31,0-6-2.69-6-6c0-0.55-0.45-1-1-1s-1,0.45-1,1c0,4.42,3.58,8,8,8s8-3.58,8-8 C21,8.19,17.41,4.6,12,2z" />
               </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl font-bold tracking-tight">Estética</span>
              <span className="text-[10px] uppercase font-semibold tracking-[0.2em] opacity-80">Dental y del Rostro</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <a href="#" className="w-11 h-11 bg-primary rounded-full flex items-center justify-center hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
            </a>
            <a href="#" className="w-11 h-11 bg-primary rounded-full flex items-center justify-center hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            </a>
            <a href={whatsappCita} target="_blank" rel="noopener noreferrer" className="w-11 h-11 bg-primary rounded-full flex items-center justify-center hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            </a>
          </div>
        </div>

        {/* Content Section: 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-sm">
          
          {/* NOSOTROS Column */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold tracking-widest uppercase border-l-4 border-primary pl-4">Nosotros</h4>
            <p className="text-slate-400 leading-relaxed font-light">
              Estética Dental y del Rostro es una empresa de servicios odontológicos especializada en estética dental con más de 10 años de presencia en el mercado de salud.
            </p>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                </div>
                <p className="text-slate-300">Av. Ejército #107-C, Yanahuara - Arequipa, Peru</p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                </div>
                <p className="text-slate-300">987 898 064</p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                </div>
                <p className="text-slate-300">odontikadelperu.com@gmail.com</p>
              </div>
            </div>
          </div>

          {/* LINKS Column */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold tracking-widest uppercase border-l-4 border-primary pl-4">Links</h4>
            <ul className="space-y-4">
              {NAVIGATION_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-slate-400 hover:text-primary transition-colors flex items-center space-x-2">
                    <svg className="w-3 h-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7"/></svg>
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
              <li>
                <a href={whatsappCita} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary transition-colors flex items-center space-x-2">
                  <svg className="w-3 h-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7"/></svg>
                  <span>Cita Online</span>
                </a>
              </li>
            </ul>
          </div>

          {/* HORARIOS Column */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold tracking-widest uppercase border-l-4 border-primary pl-4">Horarios</h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <span className="text-slate-400">Lunes - Viernes</span>
                <span className="text-primary font-bold">9:00 - 13:00 / 16:00 - 20:00</span>
              </div>
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <span className="text-slate-400">Sábado</span>
                <span className="text-primary font-bold">9:00 - 13:00</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Domingo</span>
                <span className="text-red-400 font-bold uppercase tracking-wider">Cerrado</span>
              </div>
            </div>
            <div className="mt-8 p-4 bg-primary/10 rounded-lg border border-primary/20">
               <div className="flex items-center space-x-2 text-primary">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                  <span className="text-xs font-bold uppercase tracking-widest">Abierto Ahora</span>
               </div>
            </div>
          </div>

        </div>

        {/* Bottom Section: Copyright */}
        <div className="mt-16 pt-8 border-t border-white/10 text-center">
          <p className="text-slate-500 text-xs">
            Copyright © 2025 <span className="text-slate-300 font-semibold">Estética Dental y del Rostro</span>. Diseñado con excelencia. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
