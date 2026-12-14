export const site = {
  name: 'Munay Sazón',
  tagline: 'Cocina cusqueña con alma',
  description:
    'Restaurante de comida cusqueña en el corazón del Cusco. Sabores auténticos de los Andes, preparados con insumos locales y el cariño de nuestra tierra.',
  phone: '+51 984 123 456',
  phoneClean: '51984123456',
  email: 'hola@munaysazon.pe',
  address: 'Calle Triunfo 345, Centro Histórico, Cusco, Perú',
  addressShort: 'Calle Triunfo 345, Cusco',
  hours: [
    { days: 'Lunes a Sábado', time: '12:00 p. m. – 10:00 p. m.' },
    { days: 'Domingos y feriados', time: '12:00 p. m. – 8:00 p. m.' },
  ],
  socials: {
    instagram: 'https://instagram.com/munaysazon',
    facebook: 'https://facebook.com/munaysazon',
    tiktok: 'https://tiktok.com/@munaysazon',
  },
  mapEmbed:
    'https://www.openstreetmap.org/export/embed.html?bbox=-71.9805%2C-13.5185%2C-71.9755%2C-13.5145&layer=mapnik&marker=-13.5165%2C-71.9780',
  mapLink: 'https://www.openstreetmap.org/?mlat=-13.5165&mlon=-71.9780#map=17/-13.5165/-71.9780',
}

export type NavItem = { label: string; to: string }

export const navItems: NavItem[] = [
  { label: 'Inicio', to: '/' },
  { label: 'Menú', to: '/menu' },
  { label: 'Nosotros', to: '/nosotros' },
  { label: 'Contacto', to: '/contacto' },
]
