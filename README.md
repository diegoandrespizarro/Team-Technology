# EnerViento 🌀

> Energía eólica sin aspas: proyecto final del curso **Full Stack de Rolling Code** (equipo 95i · Team Technology).

**🔗 Demo:** [enerviento.netlify.app](https://enerviento.netlify.app/)

EnerViento es un sitio para una empresa ficticia que difunde la **tecnología eólica sin aspas**: un cilindro vertical, montado sobre una varilla elástica, que oscila por resonancia con el viento y convierte ese movimiento en electricidad mediante un alternador.

> La tecnología y las imágenes de referencia corresponden a [Vortex Bladeless](https://vortexbladeless.com/). Este es un proyecto académico, sin fines comerciales.

## ✨ Características

- **Portada con video de fondo** que se carga solo cuando conviene (pantallas anchas, sin modo ahorro de datos ni `prefers-reduced-motion`); en mobile se ve una imagen liviana.
- **Formulario de contacto funcional** con [Netlify Forms](https://docs.netlify.com/forms/setup/): envío asíncrono, validación nativa y anti-spam con honeypot.
- **Diseño responsive** mobile-first con menú a pantalla completa en mobile.
- **Rendimiento:** imágenes en WebP (de ~19 MB a ~1 MB), carga diferida (`loading="lazy"`), video de YouTube que se inserta recién al hacer clic y caché larga de assets.
- **Accesibilidad:** HTML semántico, link para saltar al contenido, foco visible, textos alternativos, `aria-*` en la navegación y respeto por `prefers-reduced-motion`.
- **SEO:** meta descripción, Open Graph / Twitter Cards, URLs canónicas y página 404 propia.
- Animaciones de entrada con `IntersectionObserver`, carrusel con `scroll-snap` y FAQ con `<details>` nativo: sin dependencias de JavaScript.

## 🛠️ Tecnologías

HTML5 · CSS3 (custom properties, grid, `clamp()`) · JavaScript vanilla · Bootstrap Icons · Google Fonts · Git & GitHub · Netlify

## 📁 Estructura

```
├── index.html            # Inicio
├── page/
│   ├── tecnologia.html   # Cómo funciona la tecnología
│   └── aboutus.html      # Equipo
├── 404.html
├── home.html             # Redirección (URL antigua)
├── style/main.css        # Sistema de diseño único
├── js/main.js            # Interacciones
├── assets/img/           # Imágenes optimizadas (WebP)
├── assets/video/
└── netlify.toml          # Redirecciones y headers
```

## 🚀 Correr localmente

No requiere build. Cualquier servidor estático sirve:

```bash
npx serve .
# o
python -m http.server 8000
```

> El formulario solo envía mensajes una vez desplegado en Netlify (con *Form detection* activado en el panel del sitio).

## 🤝 Equipo

| | GitHub |
|---|---|
| Diego Pizarro | [@diegoandrespizarro](https://github.com/diegoandrespizarro) |
| Agostina Suarez | [@agosssuarez](https://github.com/agosssuarez) |
| Lisandro Vera | [@LisandroVera](https://github.com/LisandroVera) |
| Mariano Godoy | [@Mariano-Godoy](https://github.com/Mariano-Godoy) |
| Lucas Ulloa | [@1985laual](https://github.com/1985laual) |
| Jeremías Pedraza | [@jpedraza-1](https://github.com/jpedraza-1) |

Trabajamos con ramas por funcionalidad (`feature/*`), integrando a `Develop` mediante pull requests y publicando desde `master` con deploy automático en Netlify.
