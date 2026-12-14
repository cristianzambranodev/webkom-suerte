// Configuración central del sitio. Edita aquí antes de publicar en el dominio definitivo.
export const site = {
  /** Catálogo del panel de Webkom. Vacío = usa la lista de src/data/productos.ts. También se puede dar con la variable PANEL_API. */
  panelApi: '',
  name: 'Suerte',
  url: 'https://suerte.webkomagency.com',
  temporal: true, // true = no indexar mientras vive en el subdominio temporal
  preview: false,  // true = muestra la franja de vista previa y las marcas de contenido provisional
  /** WhatsApp Business de Suerte, confirmado por Cristian el 14 dic (wa.me/c/573125350016). */
  whatsapp: '573125350016',
  catalogo: 'https://wa.me/c/573125350016',
  contactFallback: { label: 'DM de Instagram', href: 'https://ig.me/m/suerte.ind' },
  instagram: 'https://www.instagram.com/suerte.ind/',
  city: 'Medellín',
};
