# PEDRO//DESK

Landing de portafolio de Pedro Ezequiel Velaz: una mesa de ayuda retro en pixel art.
Vite + TypeScript (strict) en vanilla, sin backend y sin requests externos en runtime.
Fuentes auto-hospedadas con @fontsource: Pixelify Sans (títulos), JetBrains Mono (texto) e Inter (lista de proyectos y modal).

## Requisitos

Node.js 20 o más nuevo.

## Uso

```bash
npm install
npm run dev      # desarrollo
npm test         # tests del matcher, placeholders y mailto
npm run build    # build estático en dist/
npm run preview  # servir dist/ localmente
```

## Versión de un solo archivo (sin servidor)

```bash
npm run build:html
```

Genera `dist-html/PedroDesk.html`: un único archivo con todo adentro (código, estilos, fuentes,
sprites y el CV). Se abre con doble click en cualquier navegador, sin npm ni internet.
Para actualizarlo después de cambiar datos o proyectos, volvé a correr ese comando.

## CV

Copiá tu CV a `public/cv.pdf` **antes** de `npm run dev` / `npm run build`.
Si el archivo no existe, los botones de CV no se renderizan (se chequea en `vite.config.ts`).

## Seguridad

Es un sitio estático: no hay servidor, base de datos ni login, así que no existe superficie para
SQL injection ni robo de sesiones. Lo que sí tiene:

- **Content Security Policy** (en `vite.config.ts`): solo se ejecuta código propio, la página no se
  conecta a ningún servidor (`connect-src 'none'`) y no se puede embeber contenido externo.
  `PedroDesk.html` lleva su propia política, que habilita únicamente su script por hash SHA-256.
- **Referrer policy `no-referrer`**: los links externos no reciben desde qué página llegaron.
- **Sin datos sensibles en el código**: el teléfono no viaja en el bundle si `showPhone` es `false`
  (un test lo controla) y `public/cv.pdf` está en `.gitignore`.
- Todo texto dinámico se escapa antes de insertarse; los valores del formulario se validan
  contra listas conocidas; links externos con `rel="noopener"`; sin source maps en producción.
- Tests que verifican que los links sean https a dominios conocidos y que los datos no traigan HTML.
- `npm audit`: 0 vulnerabilidades.

Límite de GitHub Pages: no permite cabeceras HTTP propias, así que no hay `X-Frame-Options` ni
HSTS configurables (GitHub ya sirve todo por HTTPS).

## Deploy (GitHub Pages)

`.github/workflows/deploy.yml` compila y publica el sitio en cada `git push` a `main`:
instala, corre los tests, compila con la ruta del repo y publica `dist/` en GitHub Pages.

Una sola vez, en el repo de GitHub: **Settings > Pages > Source: GitHub Actions**.
La URL queda en `https://<usuario>.github.io/<repo>/`.

## Cómo funciona

1. **Pantalla de inicio** (`src/ui/splash.ts`): escena pixel animada y botón ENTRAR (o Enter).
2. **Hero** (`src/ui/hero.ts`): nombre, rol, ficha con puesto actual, estudios e idiomas, accesos
   directos y los proyectos marcados como `featured`.
3. **Mesa de ayuda** (`src/ui/ticket.ts` + `src/data/tickets.ts`): el visitante pide un ticket por categoría,
   el agente lo procesa (Abierto → Asignado → En curso → Resuelto) y lo cierra mostrando los proyectos de
   esa categoría, las herramientas con nombre propio y las tareas del CV relacionadas.
4. **Base de conocimiento, Historial, Inventario y Contacto**, todo armado desde `src/data/`.
   El contacto ofrece Gmail, Outlook, la app de correo (`mailto:`) o copiar el mensaje.

## Idiomas

La página arranca en **inglés** y el botón ES/EN de la barra (o "Español" en la pantalla de inicio)
cambia todo al instante. La elección se recuerda en el navegador.

- Textos de la interfaz: `src/i18n.ts` (objetos `es` y `en`; TypeScript avisa si falta una clave).
- Datos en inglés (proyectos, experiencia, formación, inventario, comentarios del ticket): `src/data/en.ts`.
- Si agregás un proyecto, sumá también su traducción en `projectsEn`: un test falla si falta.

## Datos

- `src/data/projects.ts` — proyectos (Base de conocimiento)
- `src/data/experience.ts` — experiencia, formación, voluntariado e inventario
- `src/data/contact.ts` — contacto. El teléfono se oculta con `showPhone: false`.

### Agregar o actualizar un proyecto

Editá `src/data/projects.ts` (copiá un bloque y cambiá `id`, textos, `categories` y `keywords`).
Si cambia la cantidad de proyectos o cuáles tienen demo/descarga, ajustá esos dos tests en
`tests/site.test.ts`. Después: `npm test` y `npm run build`.

## Easter eggs

- Código Konami (arriba, arriba, abajo, abajo, izquierda, derecha, izquierda, derecha, B, A): modo incidente mayor.
- 5 clicks en el LED "Agente en línea".
