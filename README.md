# Portafolio de Deg

Portafolio estático creado con Astro, sin frameworks de interfaz en el navegador. La interfaz es un gestor de partidas guardadas: cada proyecto es un cartucho en una tarjeta de memoria; al pasar el cursor (o moverse con las flechas) la pantalla muestra su captura, qué demuestra y sus enlaces, y al abrirlo se entra a la página del proyecto (`/proyectos/<slug>/`). Si el JS falla, cada cartucho sigue siendo un enlace normal y todo el contenido es visible.

El rediseño se planificó con el plugin Impeccable: `PRODUCT.md` (a quién sirve el sitio y qué afirma), `.impeccable/surfaces/` (contrato de dirección visual) y `.impeccable/critique/` (crítica del diseño anterior).

## Requisitos

- Node.js 22.22.0 o superior.
- npm.

## Desarrollo

```sh
npm install
npm run dev
```

Astro muestra la URL local en la terminal, normalmente `http://localhost:4321`.

## Producción

```sh
npm run build
npm run preview
```

## Verificaciones

```sh
npm run lint
npm run build
```

## Proyectos publicados

El catálogo vive en `src/data/projects.json` y se versiona en Git. Todo lo que esté ahí se genera como HTML estático, por lo que **lo ven todos los visitantes** cuando el sitio se despliega.

### Agregar un proyecto (flujo local → público)

1. Ejecuta `npm run dev` y abre `http://localhost:4321/`.
2. En la sección **Proyectos** aparece el panel punteado **«+ Agregar proyecto»** (solo existe en local). Llena nombre, descripción, categoría, tecnologías y al menos un enlace (repositorio o demo) y pulsa **Guardar en el catálogo**.
3. El proyecto se escribe en `src/data/projects.json` y aparece al instante. Cada tarjeta tiene un botón **«Quitar del catálogo»** (también solo en local).
4. Verifica que compile y publica:

   ```sh
   npm run build
   git add src/data/projects.json
   git commit -m "Add portfolio project"
   git push origin main
   ```

5. Si el hosting está configurado para desplegar `main`, el `push` publica el cambio para todos; de lo contrario, inicia el despliegue desde la plataforma.

También puedes editar `src/data/projects.json` a mano: cada objeto lleva `name`, `slug` (dirección de su página; si falta se genera del nombre), `description`, `proves` (una línea: qué demuestra el proyecto), `category`, `tags` (arreglo, puede ser vacío), `image` (nombre del archivo en `src/assets/projects/`, por ejemplo `captura.png`; también acepta una ruta de `public/` o una URL), `repository` y `demo` (usa `null` si no aplica, pero debe haber al menos uno). Opcionalmente `problem`, `challenge` y `learned` agregan las secciones «El problema», «La parte difícil» y «Qué aprendí» a la página del proyecto.

El panel y el botón «Quitar» no se incluyen en `npm run build`, y la ruta que escribe el archivo (`integrations/projects-dev-api.mjs`) solo existe en el servidor de desarrollo.

Cada proyecto es un cartucho que enlaza a su propia página, con la captura, la ficha y los enlaces a demo y código. Guarda las capturas en `src/assets/projects/`: Astro las convierte a AVIF/WebP en varios tamaños al compilar.

## Habilidades

Las habilidades se agrupan en `src/data/skills.js`. Cada una lleva `level: 1`, `2` o `3` (Básico, Intermedio, Avanzado) y `tags`: las etiquetas de `projects.json` que cuentan como uso, para enlazar la habilidad con los proyectos que la demuestran.

## Conectar un CMS más adelante

Todavía no hay un CMS conectado. Para añadir uno, se definiría en el CMS un tipo de contenido “Proyecto” con campos como nombre, descripción, categoría, repositorio, demo e imagen. Astro consultaría esos datos al compilar y los usaría para generar la página estática. Al publicar cambios en el CMS, un webhook podría iniciar un nuevo despliegue. Las claves privadas necesarias se guardarían como variables de entorno del servicio de compilación, nunca en el navegador.
