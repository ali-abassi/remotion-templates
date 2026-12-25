

# Colección de Plantillas de Remotion

**Una colección curada de plantillas de video de Remotion listas para producción, para agentes de codificación IA y desarrolladores.**

## ¿Qué es esto?

Este repositorio proporciona a Claude Code, Cursor y otros asistentes de codificación IA:
- **SKILL.md** - Contexto completo para crear videos con Remotion
- **Índice de plantillas curado** - Las mejores plantillas de la comunidad y oficiales
- **Patrones de diseño** - Mejores prácticas de composición de video
- **Ejemplos de inicio rápido** - Código listo para copiar y pegar

## Categorías de Plantillas

### Plantillas Oficiales (remotion-dev)

| Plantilla | Estrellas | Descripción | Ideal Para |
|----------|-------|-------------|----------|
| [template-audiogram](https://github.com/remotion-dev/template-audiogram) | 237 | Clips de podcast con formas de onda y subtítulos | Podcasts, contenido de audio |
| [template-three](https://github.com/remotion-dev/template-three) | 82 | Integración 3D con React Three Fiber | Muestras de producto, 3D |
| [template-next-app-dir-tailwind](https://github.com/remotion-dev/template-next-app-dir-tailwind) | 41 | Next.js + Tailwind + Lambda SaaS | Aplicaciones de generación de video |
| [template-react-router](https://github.com/remotion-dev/template-react-router) | 27 | React Router 7 + Lambda | Aplicaciones de video multipágina |
| [template-skia](https://github.com/remotion-dev/template-skia) | 21 | Gráficos React Native Skia | Efectos visuales avanzados |
| template-music-visualization | - | Visualizadores de espectro y forma de onda | Videos musicales |
| template-code-hike | - | Animaciones de sintaxis de código | Tutoriales, contenido técnico |

### Bibliotecas de Leyendas y Subtítulos

| Plantilla | Estrellas | Descripción | Características |
|----------|-------|-------------|----------|
| [remotion-subtitles](https://github.com/ahgsql/remotion-subtitles) | 76 | 17 estilos de leyendas animadas | Rebote, Fuego, Glitch, Neón, 3D, Rayo |
| [remotion-animation](https://github.com/ahgsql/remotion-animation) | 36 | Keyframes de CSS en Remotion | 80+ efectos de animate.css |
| [remotion-lottie](https://github.com/ahgsql/remotion-lottie) | 19 | Sincronización Lottie/After Effects | Control perfecto por fotograma |

### Visualización de Audio

| Plantilla | Estrellas | Descripción | Estilos |
|----------|-------|-------------|--------|
| [remotion-audio-visualizers](https://github.com/marcusstenbeck/remotion-audio-visualizers) | 68 | Componentes de visualización de audio | Barras, espectro, forma de onda |
| [remotion-audio-visualizer](https://github.com/satelllte/remotion-audio-visualizer) | 46 | Viz de audio minimalista | Limpia, personalizable |
| [remotion-audio-player-template](https://github.com/varunpbardwaj/remotion-audio-player-template) | 7 | Reproductor de audio reutilizable | Componente UI de reproductor |

### Efectos y Animaciones

| Plantilla | Estrellas | Descripción | Efectos |
|----------|-------|-------------|---------|
| [remotion-templates](https://github.com/reactvideoeditor/remotion-templates) | 60 | Colección gratuita de efectos | Lluvia Matrix, partículas, glitch, ondas |
| [fireship-remotion-intro](https://github.com/thecmdrunner/fireship-remotion-intro) | 16 | Estilo Fireship Code Report | Cámara 3D, feed de noticias |
| [remotion-fireship](https://github.com/wcandillon/remotion-fireship) | - | Video "Hecho con código" | Creación de video meta |

### Visualización de Datos

| Plantilla | Estrellas | Descripción | Caso de Uso |
|----------|-------|-------------|----------|
| [github-stats-remotion](https://github.com/LukasParke/github-stats-remotion) | 6 | Video de perfil de GitHub | Portfolios de desarrolladores |
| [remotion-globegl](https://github.com/alexfernandez803/remotion-globegl) | 9 | Visualización de globo 3D | Datos geográficos |
| [mafs-remotion-animation](https://github.com/Octoframes/mafs-remotion-animation) | 1 | Visualizaciones matemáticas | Contenido educativo |

### Redes Sociales

| Plantilla | Estrellas | Descripción | Plataforma |
|----------|-------|-------------|----------|
| [remotion-instagram](https://github.com/hardikmodi1/remotion-instagram) | 5 | Muestra de perfil | Instagram |
| [remotion-tiktok](https://github.com/heyirfanaziz/remotion-tiktok) | - | Estilo TikTok | TikTok, Reels |
| [github-unwrapped](https://github.com/remotion-dev/github-unwrapped) | - | Resumen del año | Recopilaciones personalizadas |

### Despliegue e Infraestructura

| Plantilla | Estrellas | Descripción | Stack |
|----------|-------|-------------|-------|
| [remotion-sst](https://github.com/karelnagel/remotion-sst) | 25 | AWS Lambda con SST/Pulumi | Despliegue IaC |
| [Remotion-Matrix-Renderer](https://github.com/yuvraj108c/Remotion-Matrix-Renderer) | 22 | Optimización de GitHub Actions | Renderizado CI 6x más rápido |
| [remotion-gtts-template](https://github.com/thecmdrunner/remotion-gtts-template) | 16 | Integración Google TTS | Narración automatizada |

### Gráficos 3D y Avanzados

| Plantilla | Estrellas | Descripción | Tecnología |
|----------|-------|-------------|------|
| [template-three](https://github.com/remotion-dev/template-three) | 82 | React Three Fiber | Mockups de teléfonos, modelos 3D |
| [remotion-three-gltf-example](https://github.com/remotion-dev/remotion-three-gltf-example) | 5 | Carga de modelos GLTF | Activos 3D |
| [tldraw-remotion-animation](https://github.com/Octoframes/tldraw-remotion-animation) | 9 | Animaciones de pizarra | Videos explicativos |

---

## Instalación Rápida

### Cualquier Plantilla
```bash
# Clonar plantilla específica
git clone https://github.com/[org]/[template-name]
cd [template-name]
npm install
npm run dev
```

### Plantillas Oficiales (Recomendadas)
```bash
# Selección interactiva de plantillas
npx create-video@latest

# O plantilla específica
npx create-video@latest --template=audiogram
npx create-video@latest --template=three
npx create-video@latest --template=next-tailwind
```

### Bibliotecas de Leyendas (NPM)
```bash
npm install @ahgsql/remotion-subtitles
npm install @ahgsql/remotion-animation
npm install remotion-audio-visualizers
```

---

## Uso con Agentes de Codificación IA

### Configuración de Claude Code
```bash
# Copiar SKILL.md al directorio de habilidades
cp SKILL.md ~/.claude/skills/remotion/SKILL.md
```

### Otros Asistentes de IA
Pega el contenido de `SKILL.md` en el contexto de tu IA al trabajar en proyectos de Remotion.

---

## Guía de Selección de Plantillas

### Por Caso de Uso

| Quiero crear... | Plantilla Recomendada |
|-------------------|---------------------|
| Clips de podcast | template-audiogram |
| Leyendas para TikTok/Reels | remotion-subtitles |
| Visualizador de música | remotion-audio-visualizers |
| Demo de producto (3D) | template-three |
| Plataforma SaaS de video | template-next-app-dir-tailwind |
| Portafolio de desarrollador | github-stats-remotion |
| Tutorial de código | template-code-hike |
| Intro para YouTube | fireship-remotion-intro |
| Visualización de datos | remotion-globegl |

### Por Complejidad

| Nivel | Plantillas |
|-------|-----------|
| Principiante | template-blank, template-helloworld |
| Intermedio | template-audiogram, remotion-subtitles |
| Avanzado | template-three, template-skia |
| Producción | template-next-app-dir-tailwind, remotion-sst |

---

## Vitrina Destacada

### 1. Leyendas Animadas (remotion-subtitles)
17 estilos de leyendas listos para viralizarse:
- **Bounce** - Las letras aparecen con rebote
- **Fire** - Efecto de texto en llamas
- **Glitch** - Distorsión digital
- **Neon** - Efecto de brillo
- **3D** - Perspectiva de profundidad
- **Lightning** - Resaltados eléctricos
- **Typewriter** - Carácter por carácter
- **Explosive** - Animación de estallido

### 2. Visualizadores de Audio
- Barras de analizador de espectro
- Pantalla radial circular
- Osciloscopio de forma de onda
- Curvas de respuesta en frecuencia
- Animaciones reactivas al ritmo

### 3. Muestras de Producto 3D
- Mockups de teléfonos con pantallas de video
- Exhibidores de productos rotativos
- Órbitas y zoom de cámara
- Personalización de materiales
- Iluminación ambiental

---

## Recursos

- [Documentación de Remotion](https://remotion.dev/docs)
- [Vitrina de Remotion](https://remotion.dev/showcase)
- [Discord de Remotion](https://remotion.dev/discord)
- [Referencia de API](/Users/ali/Desktop/API-Docs/remotion/)

---

## Licencia

Esta colección está licenciada bajo MIT. Las plantillas individuales tienen sus propias licencias: verifica cada repositorio antes del uso comercial.

---

**Construido para la era de la creación de video asistida por IA.**
