/**
 * Textos de la muestra de "Páginas web".
 *
 * Está pensada para empresas de camiones, obra y maquinaria. La persona escribe
 * libremente a qué se dedica. Si calza con alguno de estos rubros, la muestra usa
 * su frase, su botón y su foto; si no calza con ninguno, arma una con sus propias
 * palabras (ver `leerRubro`). Son textos de ejemplo,
 * no describen a una empresa real.
 *
 * Para sumar un rubro basta con agregarlo a la lista. El orden importa: gana el
 * primero que calce, así que lo más específico va antes. `clave` se compara
 * contra el texto en minúsculas y sin tildes. Las fotos están en
 * src/assets/img/ejemplos.
 */

export type Rubro = {
  clave: RegExp;
  title: string;
  lead: string;
  boton: string;
  services: readonly [string, string, string];
  foto: string;
};

export const rubros: readonly Rubro[] = [
  {
    clave: /cama ?baja|(transporte|traslado) de (maquin|equipo)/,
    title: 'Tu máquina, de una faena a otra',
    lead: 'Dinos el modelo, el peso y la ruta.',
    boton: 'Cotizar traslado',
    services: ['Cama baja', 'Maquinaria', 'Regiones'],
    foto: 'retro',
  },
  {
    clave: /aljibe|\bagua\b|mata ?polvo|humecta/,
    title: 'Agua donde no llega la red',
    lead: 'Para obras, caminos y casas.',
    boton: 'Pedir agua',
    services: ['Obras', 'Caminos', 'Casas'],
    foto: 'aljibe',
  },
  {
    clave: /hormigon|concreto|mixer|betonera|cemento/,
    title: 'El camión llega antes de que fragüe',
    lead: 'Dinos cuántos cubos, para qué y qué día.',
    boton: 'Pedir hormigón',
    services: ['Radieres', 'Losas', 'Con bomba'],
    foto: 'mixer',
  },
  {
    clave: /\bfosas?\b|limpiafosa|banos? quimico|alcantarilla/,
    title: 'El trabajo que nadie quiere hacer',
    lead: 'Limpiamos fosas y baños de obra. Tú ni te acercas.',
    boton: 'Pedir limpieza',
    services: ['Fosas', 'Baños de obra', 'Mantención'],
    foto: 'edificio',
  },
  {
    clave: /demolicion|demoler/,
    title: 'Abajo hoy, limpio mañana',
    lead: 'Demolemos y nos llevamos lo que queda.',
    boton: 'Cotizar demolición',
    services: ['Casas', 'Galpones', 'Retiro'],
    foto: 'demolicion',
  },
  {
    clave: /chatarra|fierro viejo|recicla/,
    title: 'Ese fierro botado vale plata',
    lead: 'Lo pesamos, lo pagamos y nos lo llevamos.',
    boton: 'Vender chatarra',
    services: ['Fierro', 'Cobre', 'Retiro'],
    foto: 'demolicion',
  },
  {
    clave: /escombro|\bretiros?\b|basura|residuo|desecho/,
    title: 'Tú sigue con la obra. El escombro es nuestro',
    lead: 'Mándanos una foto y te decimos cuántos viajes son.',
    boton: 'Pedir retiro',
    services: ['Escombros', 'Tierra', 'Despuntes'],
    foto: 'demolicion',
  },
  {
    clave:
      /movimientos? de tierra|excava|\bretro|maquinaria|bulldozer|motonivel|minicarg|nivela|emparej/,
    title: 'Tu terreno, listo para construir',
    lead: 'Máquina con operador, por hora o por trabajo.',
    boton: 'Cotizar trabajo',
    services: ['Excavación', 'Emparejado', 'Retiro'],
    foto: 'excavadora',
  },
  {
    clave:
      /fabrica.*(tolva|batea|rampla|carrocer)|carrocer|solda|metalmec|maestranza|estructuras? metalica|galpon|torner/,
    title: 'Soldado para aguantar la carga',
    lead: 'Reparamos, reforzamos y fabricamos en fierro.',
    boton: 'Cotizar trabajo',
    services: ['Tolvas', 'Barandas', 'Refuerzos'],
    foto: 'soldadura',
  },
  {
    clave: /asfalt|paviment|bacheo|solera/,
    title: 'Un camino sin hoyos ni barro',
    lead: 'Dinos cuántos metros son y dónde queda.',
    boton: 'Cotizar metros',
    services: ['Pavimento', 'Bacheo', 'Soleras'],
    foto: 'camino',
  },
  {
    clave:
      /arido|\barenas?\b|ripio|gravilla|estabilizado|bolones|maicillo|\btierra\b|tolva|batea|\bmaterial(es)?\b/,
    title: 'El material llega antes que los maestros',
    lead: 'Ripio, arena y tierra, por viaje o por cubo.',
    boton: 'Pedir viaje',
    services: ['Áridos', 'Tierra', 'Arriendo de tolva'],
    foto: 'tolva',
  },
  {
    clave: /remolque|rescate|\bpana\b|asistencia en ruta|grua.*(auto|camioneta|camion)/,
    title: '¿Quedaste en pana? Vamos en camino',
    lead: 'Manda tu ubicación y te decimos cuánto demoramos.',
    boton: 'Pedir grúa',
    services: ['Autos', 'Camionetas', 'Camiones'],
    foto: 'camion',
  },
  {
    clave: /\bgruas?\b|pluma|izaje|horquilla|alza ?hombre/,
    title: 'Si pesa, lo levantamos nosotros',
    lead: 'Con operador, por hora o por día.',
    boton: 'Arrendar grúa',
    services: ['Izaje', 'Descarga', 'Montaje'],
    foto: 'grua',
  },
  {
    clave: /contenedor|container|\bpuertos?\b/,
    title: 'Del puerto a tu bodega',
    lead: 'Dinos el número de contenedor y la fecha de retiro.',
    boton: 'Cotizar traslado',
    services: ['Puerto', 'Bodega', 'Regiones'],
    foto: 'contenedores',
  },
  {
    clave: /refrigerad|\bfrio\b|congelad|\bcarnes?\b|pescado|salmon/,
    title: 'Sale frío y llega frío',
    lead: 'Dinos qué llevas, cuánto pesa y a dónde va.',
    boton: 'Cotizar ruta',
    services: ['Refrigerado', 'Congelado', 'Regiones'],
    foto: 'camion',
  },
  {
    clave: /forestal|\bmaderas?\b|tronco|\blena\b|aserradero/,
    title: 'Del bosque al aserradero',
    lead: 'Trozos, madera y leña, por viaje o por temporada.',
    boton: 'Cotizar viaje',
    services: ['Trozos', 'Madera', 'Leña'],
    foto: 'troncos',
  },
  {
    clave: /agricol|\bfrutas?\b|\bgranos?\b|cosecha|ganado|\bfardos?\b|\btrigo\b|\bmaiz\b/,
    title: 'La cosecha no espera',
    lead: 'Reserva tu camión antes de que parta la temporada.',
    boton: 'Reservar camión',
    services: ['Fruta', 'Granos', 'Fardos'],
    foto: 'campo',
  },
  {
    clave: /combustible|petroleo|peligros|\bacido/,
    title: 'Carga delicada, sin apuros',
    lead: 'Dinos qué es, cuánto y a dónde va.',
    boton: 'Cotizar carga',
    services: ['Combustible', 'Químicos', 'Regiones'],
    foto: 'camion',
  },
  {
    clave: /neumatic|vulcaniza|\bllantas?\b/,
    title: 'Un neumático te para el camión entero',
    lead: 'Reparamos, cambiamos y vamos donde estés.',
    boton: 'Pedir servicio',
    services: ['Reparación', 'Cambio', 'A terreno'],
    foto: 'motor',
  },
  {
    clave: /repuesto|desarmadur/,
    title: 'El repuesto que andas buscando',
    lead: 'Mándanos una foto o el código y te decimos si está.',
    boton: 'Consultar repuesto',
    services: ['Motor', 'Frenos', 'Carrocería'],
    foto: 'herramientas',
  },
  {
    clave: /mecanic|taller|diesel|lubricentro|\bfrenos?\b|\bmotor(es)?\b|hidraulic/,
    title: 'Camión parado no factura',
    lead: 'Cuéntanos la falla y te damos hora.',
    boton: 'Pedir hora',
    services: ['Motor', 'Frenos', 'Hidráulica'],
    foto: 'motor',
  },
  {
    clave: /\bminer|\bfaenas?\b/,
    title: 'De día y de noche, la faena sigue',
    lead: 'Camiones con conductor para tu operación.',
    boton: 'Cotizar faena',
    services: ['Mineral', 'Insumos', 'Personal'],
    foto: 'tolva',
  },
  {
    clave: /mudanza|\bmudar/,
    title: 'La casa completa, en un solo viaje',
    lead: 'Cargamos, amarramos y bajamos contigo.',
    boton: 'Cotizar mudanza',
    services: ['Casas', 'Oficinas', 'Regiones'],
    foto: 'ruta',
  },
  {
    clave: /pasajero|\bpersonal\b|escolar|\bbus(es)?\b|minibus/,
    title: 'Tu gente a la hora, todos los días',
    lead: 'Dinos cuántos van y a qué hora los pasamos a buscar.',
    boton: 'Cotizar traslado',
    services: ['Faenas', 'Empresas', 'Turnos'],
    foto: 'costa',
  },
  {
    clave: /constru|contratista|remodela|ampliacion|\bobras?\b|moldaje|albanil|techumbre/,
    title: 'Del plano a la llave en la mano',
    lead: 'Cuéntanos qué quieres construir y dónde.',
    boton: 'Cotizar mi obra',
    services: ['Casas', 'Ampliaciones', 'Galpones'],
    foto: 'construccion',
  },
  {
    clave:
      /flete|transporte|\bcarga\b|camion|logistica|despacho|encomienda|reparto|distribu|rampla/,
    title: 'Dinos desde dónde y hasta dónde',
    lead: 'Nosotros ponemos el camión y el conductor.',
    boton: 'Cotizar flete',
    services: ['Fletes', 'Carga completa', 'Regiones'],
    foto: 'carretera',
  },
];

export type Muestra = Omit<Rubro, 'clave'> & {
  /** Lo que escribió la persona. Va sobre el título. */
  kicker: string;
};

/** Sugerencias para probar con un toque. La primera es la muestra inicial. */
export const sugerencias = [
  'Transporte de áridos',
  'Retiro de escombros',
  'Camión aljibe',
  'Grúa pluma',
  'Movimiento de tierra',
  'Fletes y mudanzas',
] as const;

export const nombreEjemplo = 'Tu Empresa';

const sinTildes = (texto: string) =>
  texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

/** Arma la muestra para cualquier rubro, esté o no en la lista. */
export function leerRubro(texto: string): Muestra {
  const limpio = texto.trim().replace(/\s+/g, ' ') || sugerencias[0];
  const propio = limpio.charAt(0).toUpperCase() + limpio.slice(1);
  const rubro = rubros.find((r) => r.clave.test(sinTildes(limpio)));

  if (rubro) return { ...rubro, kicker: propio };

  // "Arriendo de andamios" → "¿Buscas andamios? Es acá". Las siglas y nombres propios que
  // la persona escribió con mayúscula se respetan.
  const cosa = limpio.replace(
    /^(hago|hacemos|vendo|vendemos|venta de|servicios? de|fabricaci[oó]n de|arriendo de)\s+/i,
    ''
  );
  const enFrase = /^\p{Lu}\p{Ll}/u.test(cosa) ? cosa.charAt(0).toLowerCase() + cosa.slice(1) : cosa;
  return {
    kicker: propio,
    title: `¿Buscas ${enFrase}? Es acá`,
    lead: 'Cuéntanos qué necesitas y te respondemos por WhatsApp.',
    boton: 'Escribir ahora',
    services: ['Qué hacemos', 'Trabajos', 'Cómo llegar'],
    foto: 'carretera',
  };
}

export type Acento = { id: string; label: string; color: string; on: string };

/** Colores para probar. `on` es el color del texto que va encima. */
export const acentos: readonly Acento[] = [
  { id: 'rojo', label: 'Rojo', color: '#db242d', on: '#ffffff' },
  { id: 'amarillo', label: 'Amarillo', color: '#f5b70a', on: '#16202f' },
  { id: 'azul', label: 'Azul', color: '#1d63d1', on: '#ffffff' },
  { id: 'verde', label: 'Verde', color: '#1b7a47', on: '#ffffff' },
];

/** "Café Ñuñoa Ltda." → "www.cafenunoaltda.cl" */
export function urlEjemplo(nombre: string): string {
  const slug = sinTildes(nombre)
    .replace(/[^a-z0-9]/g, '')
    .slice(0, 24);
  return `www.${slug || 'tuempresa'}.cl`;
}

/**
 * Mensaje de WhatsApp con lo que la persona probó, escrito como lo diría ella.
 * Lo que venga vacío no se menciona.
 */
export function mensajeMuestra(datos: { nombre: string; hace: string; color: string }): string {
  const { nombre, hace, color } = datos;
  return [
    nombre
      ? `Hola, soy de ${nombre} y queremos hacer nuestra página web.`
      : 'Hola, quiero hacer la página web de mi empresa.',
    hace ? `Lo nuestro: ${hace.charAt(0).toLowerCase()}${hace.slice(1)}.` : '',
    color ? `Probé la muestra en ${color.toLowerCase()} y me gustó.` : '',
    '¿Cuándo podemos hablar?',
  ]
    .filter(Boolean)
    .join(' ');
}
