// level: 1 = Básico, 2 = Intermedio, 3 = Avanzado
// tags: etiquetas de projects.json que cuentan como uso de esta tecnología (para enlazar
// cada habilidad con los proyectos que la demuestran).
export const levels = {
  1: 'Básico',
  2: 'Intermedio',
  3: 'Avanzado',
}

export const groups = [
  {
    name: 'Lenguajes',
    skills: [
      { name: 'JavaScript', description: 'Lógica de aplicación e interactividad', level: 3, tags: ['JavaScript', 'React', 'React Native'] },
      { name: 'TypeScript', description: 'Tipado estático en JavaScript', level: 1, tags: ['TypeScript'] },
      { name: 'Java', description: 'Lógica de servidor y backend', level: 3, tags: ['Java', 'Spring'] },
      { name: 'Python', description: 'Automatización y manejo de datos', level: 2, tags: ['Python'] },
    ],
  },
  {
    name: 'Interfaces',
    skills: [
      { name: 'HTML + CSS', description: 'Maquetación responsive y accesible', level: 3, tags: ['HTML', 'CSS'] },
      { name: 'React', description: 'Interfaces basadas en componentes', level: 2, tags: ['React', 'React Native'] },
      { name: 'Bootstrap', description: 'Prototipado rápido de interfaces', level: 2, tags: ['Bootstrap'] },
    ],
  },
  {
    name: 'Herramientas',
    skills: [
      // `link` cuenta como uso cuando el enlace del proyecto contiene ese texto.
      { name: 'GitHub', description: 'Control de versiones y trabajo colaborativo', level: 3, tags: [], link: 'github.com' },
      { name: 'Netlify', description: 'Despliegue continuo de sitios web', level: 2, tags: [], link: 'netlify.app' },
    ],
  },
]
