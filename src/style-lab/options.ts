export const styles = [
  { id: 'marfil', name: 'Marfil' },
  { id: 'medianoche', name: 'Medianoche' },
  { id: 'carnaval', name: 'Carnaval' },
  { id: 'cancha', name: 'Cancha' },
] as const

export type StyleId = (typeof styles)[number]['id']

export const phrases = [
  { title: 'Cumplo yo, escoges tú', message: 'Hay de todos los precios. Aparta el tuyo y nadie más lo repite.' },
  { title: 'Un año más, casa nueva', message: 'Cumplo años y me voy a vivir solo. Aquí está lo que quiero y lo que me hace falta.' },
  { title: 'Regálame sin adivinar', message: 'Te ahorro el «¿qué quieres de cumpleaños?». Elige algo y listo.' },
  { title: 'Se viene mi cumple', message: 'Escoge algo de la lista, o solo mándame un abrazo. Las dos cosas me alegran.' },
  { title: 'Lo quiero todo, pero tranqui', message: 'Con una sola cosa de esta lista me haces el año.' },
  { title: 'Mi nuevo capítulo', message: 'Año nuevo, casa nueva y el mismo Andrés. Si quieres ser parte, aquí van unas ideas.' },
]
