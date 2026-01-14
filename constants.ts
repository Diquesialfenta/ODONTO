
export const WHATSAPP_NUMBER = "51987898064";

export const getWhatsAppLink = (message: string) => {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

export const NAVIGATION_LINKS = [
  { label: 'Inicio', href: '#' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Especialidades', href: '#especialidades' },
  { label: 'Tratamientos', href: '#tratamientos' },
  { label: 'Contáctanos', href: '#contacto' },
];
