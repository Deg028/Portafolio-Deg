import raw from '../data/projects.json'

// Capturas optimizables: cualquier imagen en src/assets/projects/ se encuentra por su nombre de
// archivo. En projects.json el campo `image` puede ser "/projects/Captura.png" o "Captura.png";
// si el archivo no está en src/assets/projects/, se usa la ruta tal cual (public/ o URL https).
const assets = import.meta.glob('../assets/projects/*.{png,jpg,jpeg,webp,avif}', { eager: true, import: 'default' })
const byFile = Object.fromEntries(Object.entries(assets).map(([path, mod]) => [path.split('/').pop(), mod]))

// Color de etiqueta de cada cartucho, en orden; se repite si hay más proyectos.
const labels = ['mustard', 'teal', 'brick', 'plum']

export function slugify(text) {
  return String(text)
    .normalize('NFD')
    .replace(/\p{M}+/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function resolveImage(image) {
  if (!image) return null
  const file = String(image).split('/').pop()
  return byFile[file] ?? String(image)
}

export const projects = raw.map((project, index) => ({
  ...project,
  slug: project.slug || slugify(project.name),
  number: String(index + 1).padStart(2, '0'),
  label: labels[index % labels.length],
  tags: project.tags ?? [],
  picture: resolveImage(project.image),
  primary: project.demo ?? project.repository,
}))

// Bloques de la tarjeta: 15 como mínimo, en filas de 3. En pantalla se muestran las filas
// ocupadas más una fila libre; el medidor cuenta todos los bloques.
export const columns = 3
export const capacity = Math.max(15, Math.ceil((projects.length + 1) / columns) * columns)
export const visibleSlots = (Math.ceil(projects.length / columns) + 1) * columns
