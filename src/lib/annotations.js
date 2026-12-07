/**
 * Imágenes anotadas (:::anotada): en ancho angosto las etiquetas se esconden y
 * cada punto se toca para abrir la suya. Una abierta a la vez; tocar fuera del
 * punto o presionar Esc la cierra. En ancho grande las etiquetas están siempre
 * visibles y los puntos no hacen nada (ni reciben foco).
 *
 * Uso (en onMount de la página): const cleanup = setupAnnotations(containerEl);
 */

// Mismo umbral que el @container de blocks.css (.annot)
const NARROW_MAX = 559;

/**
 * @param {HTMLElement} container
 * @returns {() => void} función de limpieza
 */
export function setupAnnotations(container) {
  const cleanups = [...container.querySelectorAll('.annot')].map(setupOne);
  return () => cleanups.forEach((fn) => fn());
}

function setupOne(root) {
  const items = [...root.querySelectorAll('.annot-a')];
  const isNarrow = () => root.clientWidth <= NARROW_MAX;

  function closeAll(except) {
    for (const a of items) {
      if (a === except) continue;
      a.classList.remove('is-open');
      a.querySelector('.annot-pin').setAttribute('aria-expanded', 'false');
    }
  }

  const offs = items.map((a) => {
    const pin = a.querySelector('.annot-pin');
    const onClick = (e) => {
      e.stopPropagation();
      if (!isNarrow()) return;
      const open = !a.classList.contains('is-open');
      closeAll(a);
      a.classList.toggle('is-open', open);
      pin.setAttribute('aria-expanded', String(open));
    };
    pin.addEventListener('click', onClick);
    return () => pin.removeEventListener('click', onClick);
  });

  const onRootClick = () => closeAll();
  const onKey = (e) => { if (e.key === 'Escape') closeAll(); };
  root.addEventListener('click', onRootClick);
  document.addEventListener('keydown', onKey);

  // Según el ancho: en angosto los puntos entran en el orden de tabulación; en ancho, no.
  function sync() {
    const narrow = isNarrow();
    for (const a of items) a.querySelector('.annot-pin').tabIndex = narrow ? 0 : -1;
    if (!narrow) closeAll();
  }
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(sync) : null;
  ro?.observe(root);
  sync();

  return () => {
    offs.forEach((off) => off());
    root.removeEventListener('click', onRootClick);
    document.removeEventListener('keydown', onKey);
    ro?.disconnect();
  };
}
