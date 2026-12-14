// Lee el catálogo del panel de Webkom al construir el sitio.
// Si no hay dirección del panel (variable PANEL_API o site.panelApi), cada sitio usa su lista local.
// Si la hay pero el panel no responde, la construcción falla a propósito: así nunca se publica
// un catálogo viejo por error (el sitio que ya está en línea sigue igual).
import { site } from '../site.config';

export type FotoPanel = { src: string; sm: string; alt: string };
export type ProductoPanel = {
  slug: string; nombre: string; cat: string; detalle: string; frase: string | null; etiqueta: string | null;
  variantes: string[] | null; precio: string | null; ig: string | null; nuevo: boolean; agotado: boolean; fotos: FotoPanel[];
};
export type CategoriaPanel = { slug: string; nombre: string; intro: string; portada: string };
export type CatalogoPanel = { categorias: CategoriaPanel[]; productos: ProductoPanel[] };

export const panelApi = (process.env.PANEL_API ?? (site as { panelApi?: string }).panelApi ?? '').trim();

export async function leerPanel(url = panelApi): Promise<CatalogoPanel> {
  let ultimo: unknown;
  for (let intento = 1; intento <= 3; intento++) {
    try {
      const r = await fetch(url, { headers: { accept: 'application/json' } });
      if (!r.ok) throw new Error(`respondió ${r.status}`);
      const d = (await r.json()) as CatalogoPanel;
      if (!Array.isArray(d.productos) || !Array.isArray(d.categorias)) throw new Error('respuesta sin catálogo');
      console.log(`[catálogo] ${d.productos.length} productos desde el panel`);
      return d;
    } catch (e) {
      ultimo = e;
      await new Promise((ok) => setTimeout(ok, 1500 * intento));
    }
  }
  throw new Error(`No se pudo leer el catálogo del panel (${url}): ${ultimo instanceof Error ? ultimo.message : ultimo}`);
}
