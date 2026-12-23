/*
  Esconde un control flotante al bajar y lo devuelve al subir un poco.
  Acumula el recorrido en cada dirección para que un temblor del dedo no lo
  haga parpadear. Arriba de todo siempre se ve, y también si recibe el foco
  del teclado. Marca el elemento con [data-hidden]; cada componente decide
  cómo se ve ese estado.
*/
const TOP = 24; // px desde arriba en que siempre se ve
const HIDE = 12; // px bajando para esconder
const SHOW = 8; // px subiendo para mostrar

export function hideOnScroll(node) {
  let last = window.scrollY;
  let acc = 0;

  function set(hidden) {
    node.toggleAttribute('data-hidden', hidden);
  }

  function onScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const y = Math.max(0, Math.min(window.scrollY, max)); // ignora el rebote de iOS
    const d = y - last;
    last = y;
    if (y < TOP) {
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

  window.addEventListener('scroll', onScroll, { passive: true });
  node.addEventListener('focusin', onFocus);

  return {
    destroy() {
      window.removeEventListener('scroll', onScroll);
      node.removeEventListener('focusin', onFocus);
    }
  };
}
