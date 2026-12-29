import { leerRubro, nombreEjemplo, urlEjemplo, type Acento } from '../data/web';

type Datos = { nombre?: string; hace?: string; acento?: Acento };

/** Cambia la foto con un fundido, recién cuando la nueva terminó de cargar. */
function cambiarFoto(marco: HTMLElement, src: string) {
  if (marco.dataset.actual === src) return;
  marco.dataset.actual = src;

  const nueva = new Image();
  nueva.alt = '';
  nueva.className = 'wp-foto';
  nueva.onload = () => {
    // Mientras cargaba se pudo haber elegido otro rubro.
    if (marco.dataset.actual !== src) return;
    const viejas = marco.querySelectorAll('.wp-foto');
    marco.append(nueva);
    window.setTimeout(() => viejas.forEach((foto) => foto.remove()), 700);
  };
  nueva.src = src;
}

/** Actualiza una maqueta de WebPreview.astro con los datos de una empresa. */
export function pintarMuestra(preview: HTMLElement, datos: Datos) {
  const muestra = leerRubro(datos.hace ?? '');
  const nombre = datos.nombre?.trim() || nombreEjemplo;
  const fotos = JSON.parse(preview.dataset.fotos ?? '{}') as Record<string, string>;

  const poner = (campo: string, texto: string) =>
    preview.querySelectorAll(`[data-w="${campo}"]`).forEach((el) => (el.textContent = texto));

  poner('nombre', nombre);
  poner('url', urlEjemplo(nombre));
  poner('kicker', muestra.kicker);
  poner('title', muestra.title);
  poner('lead', muestra.lead);
  poner('boton', muestra.boton);
  preview.querySelectorAll('[data-w="servicio"]').forEach((el, i) => {
    el.textContent = muestra.services[i] ?? '';
  });

  const foto = fotos[muestra.foto];
  if (foto) {
    preview
      .querySelectorAll<HTMLElement>('[data-w="fotos"]')
      .forEach((marco) => cambiarFoto(marco, foto));
  }

  if (datos.acento) {
    preview.style.setProperty('--acento', datos.acento.color);
    preview.style.setProperty('--sobre', datos.acento.on);
  }
}
