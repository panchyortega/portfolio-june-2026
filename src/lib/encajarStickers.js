// En mobile, los stickers de Sobre mí van en una capa a la derecha del título (posiciones `m` de aboutStickers.js,
// pensadas para 390 px). Si en un celular más angosto no caben a lo ancho, esta acción achica la capa entera en
// proporción (--k), sin cambiar cómo quedan entre ellos ni respecto al título. En web no hace nada.
// Uso: <div class="exp-st" use:encajarStickers>…</div> (cada sticker es un hijo .slot).

const MOBILE = '(max-width: 600px)';

export function encajarStickers(node) {
  const mq = matchMedia(MOBILE);
  let raf = 0;

  function medir() {
    raf = 0;
    node.style.removeProperty('--k');
    if (!mq.matches) return;
    const caja = node.getBoundingClientRect();
    let derecha = 0;
    node.querySelectorAll(':scope > .slot').forEach((s) => {
      const r = (s.querySelector('[data-face]') || s).getBoundingClientRect();
      derecha = Math.max(derecha, r.right - caja.left);
    });
    if (derecha > 0) node.style.setProperty('--k', Math.min(1, node.clientWidth / derecha).toFixed(4));
  }
  const pedir = () => { if (!raf) raf = requestAnimationFrame(medir); };

  const ro = new ResizeObserver(pedir);
  ro.observe(node.parentElement || node);
  mq.addEventListener('change', pedir);
  node.querySelectorAll('img').forEach((im) => im.complete || im.addEventListener('load', pedir, { once: true }));
  pedir();

  return {
    destroy() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mq.removeEventListener('change', pedir);
    }
  };
}
