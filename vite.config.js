import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { readdirSync, statSync, readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { imageSize } from 'image-size';

/**
 * Módulo virtual `virtual:image-sizes`: { '/images/...': [ancho, alto] }
 * con el tamaño real de cada imagen de static/images. Se calcula al hacer
 * build (en Node), así el markdown puede fijar el aspect-ratio del marco
 * desde el HTML y la imagen nunca se deforma mientras carga.
 */
function imageSizes() {
  const ID = 'virtual:image-sizes';
  const RESOLVED = '\0' + ID;
  const STATIC = 'static';
  const DIR = join(STATIC, 'images');
  const EXT = /\.(png|jpe?g|webp|gif|avif|svg)$/i;

  function walk(dir) {
    return readdirSync(dir).flatMap((name) => {
      const full = join(dir, name);
      return statSync(full).isDirectory() ? walk(full) : EXT.test(name) ? [full] : [];
    });
  }

  function collect() {
    const sizes = {};
    for (const file of walk(DIR)) {
      try {
        const { width, height } = imageSize(readFileSync(file));
        if (width && height) {
          sizes['/' + relative(STATIC, file).split(sep).join('/')] = [width, height];
        }
      } catch (_) {
        // Imagen que no se puede leer: queda sin tamaño y usa el respaldo (contain)
      }
    }
    return sizes;
  }

  return {
    name: 'image-sizes',
    resolveId(id) {
      if (id === ID) return RESOLVED;
    },
    load(id) {
      if (id === RESOLVED) return `export default ${JSON.stringify(collect())};`;
    },
    configureServer(server) {
      // En dev: si se agrega o cambia una imagen, recalcula y recarga
      server.watcher.add(DIR);
      const refresh = (file) => {
        if (!file.includes(join(STATIC, 'images'))) return;
        const mod = server.moduleGraph.getModuleById(RESOLVED);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: 'full-reload' });
      };
      server.watcher.on('add', refresh);
      server.watcher.on('change', refresh);
    }
  };
}

export default defineConfig({
  plugins: [imageSizes(), sveltekit()],
  define: {
    // Base path absoluto (el `base` de $app/paths sale relativo, "./", en el
    // HTML prerenderizado). Lo usa la imagen de vista previa (og:image), que
    // tiene que ser una URL completa. Mismo valor que paths.base en svelte.config.js.
    __SITE_BASE__: JSON.stringify(process.env.BASE_PATH ?? '/portfolio-june-2026')
  }
});
