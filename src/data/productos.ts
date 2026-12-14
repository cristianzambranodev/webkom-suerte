// Productos tomados del Instagram de Suerte (@suerte.ind), dic 2026: fotos y frases de sus publicaciones.
// Sin precios: se confirman por WhatsApp o en su catálogo de WhatsApp Business.
export type Producto = {
  slug: string; nombre: string; categoria: 'Camisetas' | 'Camisas' | 'Accesorios';
  detalle: string; frase?: string; foto: string; fotoAlt: string; ig: string; precio?: string;
};
const ig = (p: string) => `https://www.instagram.com/${p}`;
export const productos: Producto[] = [
  { slug: 'rezarle-a-la-suerte', nombre: 'Hay que rezarle a la suerte', categoria: 'Camisetas', detalle: 'Camiseta blanca · estampado al frente',
    foto: '/productos/camiseta-rezarle-a-la-suerte.webp', fotoAlt: 'Camiseta blanca con la frase «Hay que rezarle a la suerte» en rojo y una mano tatuada', ig: ig('p/DVBn--xDWFL/') },
  { slug: 'golpe-de-fortuna', nombre: 'No es un golpe de fortuna', categoria: 'Camisetas', detalle: 'Camiseta negra · tigre y estrellas',
    frase: 'Es el efecto de creer, persistir y levantarte una vez más.',
    foto: '/productos/camiseta-golpe-de-fortuna.webp', fotoAlt: 'Camiseta negra con un tigre y la frase «Aquí la suerte no es un golpe de fortuna»', ig: ig('p/DVBmmXhjWFr/') },
  { slug: 'daruma-verde', nombre: 'Daruma 七転び八起き', categoria: 'Camisetas', detalle: 'Camiseta verde · Daruma sobre flor de loto',
    frase: 'Cae siete veces, levántate ocho.',
    foto: '/productos/camiseta-daruma-verde.webp', fotoAlt: 'Camiseta verde con un Daruma sobre una flor de loto y la frase japonesa 七転び八起き', ig: ig('p/DfeFGzwFjuH/') },
  { slug: 'esqueleto-daruma', nombre: 'Esqueleto Daruma', categoria: 'Camisetas', detalle: 'Esqueleto gris claro · Daruma sobre flor de loto',
    foto: '/productos/esqueleto-daruma.webp', fotoAlt: 'Esqueleto gris claro con el Daruma de Suerte en la espalda', ig: ig('p/Dfc49relt8R/') },
  { slug: 'camiseta-parche', nombre: 'Camiseta con parche', categoria: 'Camisetas', detalle: 'Camiseta negra · parche bordado de la mano',
    foto: '/productos/camiseta-parche-suerte.webp', fotoAlt: 'Camiseta negra con el parche bordado de la mano en llamas de Suerte', ig: ig('p/DVB3DnlDoft/') },
  { slug: 'beisbolera-roja', nombre: 'Camisa beisbolera roja', categoria: 'Camisas', detalle: 'Ribetes blancos · bordado al pecho',
    frase: 'La suerte va contigo a donde sea.',
    foto: '/productos/beisbolera-roja.webp', fotoAlt: 'Camisa beisbolera roja con ribetes blancos', ig: ig('reel/DfDH5R5tYLF/') },
  { slug: 'beisbolera-negra', nombre: 'Camisa beisbolera negra', categoria: 'Camisas', detalle: 'Ribetes blancos · bordado al pecho',
    foto: '/productos/beisbolera-negra.webp', fotoAlt: 'Camisa beisbolera negra con ribetes blancos', ig: ig('p/Dd9LhNallQW/') },
  { slug: 'tote-bag', nombre: 'Tote bag Suerte', categoria: 'Accesorios', detalle: 'Bolsa negra reutilizable · mano en llamas',
    frase: 'La suerte jamás se desecha.',
    foto: '/productos/tote-bag.webp', fotoAlt: 'Tote bag negra con la mano en llamas de Suerte, en un skatepark', ig: ig('reel/DZdGf0TvPtZ/') },
  { slug: 'calcas', nombre: 'Calcas Suerte', categoria: 'Accesorios', detalle: 'Stickers de la marca',
    foto: '/productos/calcas.webp', fotoAlt: 'Calcas de Suerte con la mano y las llamas', ig: ig('reel/DSdIQBxDli9/') },
];
export const categorias = ['Camisetas', 'Camisas', 'Accesorios'] as const;
