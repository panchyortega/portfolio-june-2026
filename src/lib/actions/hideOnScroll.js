/*
  Esconde un control flotante al bajar y lo devuelve al subir un poco.
  Acumula el recorrido en cada dirección para que un temblor del dedo no lo
  haga parpadear. Arriba de todo siempre se ve, y también si recibe el foco
  del teclado. Marca el elemento con [data-hidden]; cada componente decide
  cómo se ve ese estado.

  Opciones:
  - scroller: quien hace scroll (ej. el sheet); sin él, la ventana
  - show: mientras sea true se queda visible (ej. al final de un caso)
*/
const TOP = 24; // px desde arriba en que siempre se ve
const HIDE = 12; // px bajando para esconder
const SHOW = 8; // px subiendo para mostrar

export function hideOnScroll(node, { scroller, show = false } = {}) {
  const target = scroller ?? window;
  let keep = show;
  let last = position();
  let acc = 0;

  function position() {
    const el = scroller ?? document.documentElement;
    const height = scroller ? el.clientHeight : window.innerHeight;
    const y = scroller ? el.scrollTop : window.scrollY;
    return Math.max(0, Math.min(y, el.scrollHeight - height)); // ignora el rebote de iOS
  }

  function set(hidden) {
    node.toggleAttribute('data-hidden', hidden);
  }

  function onScroll() {
    const y = position();
    const d = y - last;
    last = y;
    if (keep || y < TOP) {
      acc = 0;
      set(false);
      return;
    }
    if (d * acc < 0) acc = 0;
    acc += d;
    if (acc > HIDE) set(true);
    else if (acc < -SHOW) set(false);
  }

  function onFocus(e) {
    if (e.target.matches(':focus-visible')) set(false);
  }

  target.addEventListener('scroll', onScroll, { passive: true });
  node.addEventListener('focusin', onFocus);

  return {
    update({ show: next = false } = {}) {
      keep = next;
      if (keep) {
        acc = 0;
        set(false);
      }
    },
    destroy() {
      target.removeEventListener('scroll', onScroll);
      node.removeEventListener('focusin', onFocus);
    }
  };
}
