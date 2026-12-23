<!--
  BrandMark — la estrella redondeada del favicon, como marca dentro de la interfaz.
  Misma forma que static/favicon.svg: si cambias una, cambia la otra.
  Toma el color de --mark-color (por defecto el acento) y el tamaño de --mark-size.
-->
<svg class="mark" viewBox="0 0 74 74" aria-hidden="true" focusable="false">
  <polygon
    points="37,10 41,22 50.5,13.6 48,26 60.4,23.5 52,33 64,37 52,41 60.4,50.5 48,48 50.5,60.4 41,52 37,64 33,52 23.5,60.4 26,48 13.6,50.5 22,41 10,37 22,33 13.6,23.5 26,26 23.5,13.6 33,22"
    stroke-width="10"
    stroke-linejoin="round"
  />
</svg>

<style>
  .mark {
    width: var(--mark-size, var(--size-navbar-mark));
    height: var(--mark-size, var(--size-navbar-mark));
    flex-shrink: 0;
    fill: var(--mark-color, var(--bg-accent));
    stroke: var(--mark-color, var(--bg-accent));
  }
</style>
