import { site } from '../site.config';

/** Enlace de WhatsApp con mensaje prellenado. Si no hay número configurado, usa el enlace de respaldo. */
export function waHref(text: string): string {
  if (site.whatsapp) return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
  return site.contactFallback.href;
}

/** Texto del botón principal de contacto según el canal disponible. */
export const contactChannel = site.whatsapp ? 'WhatsApp' : site.contactFallback.label;
