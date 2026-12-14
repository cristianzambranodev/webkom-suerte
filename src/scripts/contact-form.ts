// Formulario sin backend: arma el mensaje con los campos y abre WhatsApp.
// Si el sitio aún no tiene número de WhatsApp, copia el mensaje y abre el canal de respaldo.
export function initContactForms() {
  document.querySelectorAll<HTMLFormElement>('form[data-wa-form]').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const intro = form.dataset.intro ?? 'Hola';
      const lines: string[] = [intro];
      form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('[data-label]').forEach((el) => {
        const v = (el as HTMLInputElement).value?.trim();
        if (v) lines.push(`${el.dataset.label}: ${v}`);
      });
      const text = lines.join('\n');
      const wa = form.dataset.wa;
      const status = form.querySelector<HTMLElement>('[data-status]');
      if (wa) {
        window.open(`https://wa.me/${wa}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
        if (status) status.textContent = 'Abrimos WhatsApp con tu mensaje listo. Solo dale enviar.';
      } else {
        try { await navigator.clipboard.writeText(text); } catch {}
        if (status) status.textContent = `Copiamos tu mensaje. Pégalo en el chat que se abrió (${form.dataset.fallbackLabel}).`;
        window.open(form.dataset.fallback, '_blank', 'noopener');
      }
    });
  });
}
