// ─────────────────────────────────────────────────────────────
//  CERTIFICACIONES
//
//  Para añadir una nueva, copia un bloque { ... } dentro de la
//  lista y rellena los campos. Se ordenan solas por fecha.
//
//  nombre       Nombre exacto del certificado
//  emisor       Quién lo emite (Cisco, Google, Microsoft, AWS, freeCodeCamp...)
//  fecha        'AAAA-MM'  (fecha de obtención, o de inicio si está en curso)
//  estado       'obtenida' o 'en-curso'
//  url          (opcional) Enlace para verificar la credencial
//  credencial   (opcional) ID de la credencial
//  habilidades  (opcional) Lista corta de lo que acredita
//  pdf          (opcional) Ruta del certificado en PDF dentro de public/
//  insignia     (opcional) Imagen de la insignia, se ve en la tarjeta
//
//  nombre y habilidades admiten traducción: { es: '...', en: '...' }
//
//  Ejemplo (bórrale las // para activarlo):
//
//  {
//    nombre: 'Introduction to Cybersecurity',
//    emisor: 'Cisco Networking Academy',
//    fecha: '2026-11',
//    estado: 'obtenida',
//    url: 'https://www.credly.com/badges/...',
//    habilidades: ['Ciberseguridad', 'Redes'],
//  },
// ─────────────────────────────────────────────────────────────

export const certificaciones = [
  // Añade aquí tus certificaciones
  {
    nombre: {
      es: 'Introducción a la Ciberseguridad',
      en: 'Introduction to Cybersecurity',
    },
    emisor: 'Cisco Networking Academy',
    fecha: '2026-11',
    estado: 'obtenida',
    credencial: 'fb5f96d4-ce59-4115-bcbb-99e8f6a00825',
    habilidades: [
      { es: 'Ciberseguridad', en: 'Cybersecurity' },
      { es: 'Seguridad en redes', en: 'Network security' },
      { es: 'Protección de datos', en: 'Data protection' },
    ],
    pdf: '/certificaciones/certificacionCiscoCiberseguridad.pdf',
    insignia: '/certificaciones/insignia-cisco-ciberseguridad.webp',
  },
  {
    nombre: {
      es: 'Cursor con Python: desarrollo inteligente con IA',
      en: 'Cursor with Python: AI-assisted development',
    },
    emisor: 'Santander Open Academy',
    fecha: '2026-10',
    estado: 'obtenida',
    habilidades: [{ es: 'IA', en: 'AI' }, 'Python', 'Cursor'],
    pdf: '/certificaciones/certificacionSantander.pdf',
  },]

// ─────────────────────────────────────────────────────────────
//  INSIGNIAS DE CLAUDE ACADEMY
//  Salen en una tarjeta propia en Certificaciones que abre una
//  ventana con todas. Cada una lleva a su PDF.
//
//  Para añadir otra: guarda el PDF y una imagen en
//  public/certificaciones/claude/ y copia un bloque { ... }.
// ─────────────────────────────────────────────────────────────

export const insigniasClaude = [
  {
    nombre: 'Introduction to Model Context Protocol',
    fecha: '2026-12-28',
    descripcion: {
      es: 'Qué es MCP y cómo conectar modelos de IA con herramientas y fuentes de datos externas mediante servidores MCP.',
      en: 'What MCP is and how to connect AI models to external tools and data sources through MCP servers.',
    },
    img: '/certificaciones/claude/introduction-to-model-context-protocol.webp',
    pdf: '/certificaciones/claude/introduction-to-model-context-protocol.pdf',
    url: 'https://academy.claude.com/verify/ff4bfca220d67220f90fccf5a352bb5e',
  },
  {
    nombre: 'Claude Code in action',
    fecha: '2026-12-20',
    descripcion: {
      es: 'Uso práctico de Claude Code en proyectos reales: flujos de trabajo, contexto del proyecto, revisión de código e integración con otras herramientas.',
      en: 'Hands-on use of Claude Code in real projects: workflows, project context, code review and integration with other tools.',
    },
    img: '/certificaciones/claude/claude-code-in-action.webp',
    pdf: '/certificaciones/claude/claude-code-in-action.pdf',
    url: 'https://academy.claude.com/verify/c42136a29995d11a94fcb35e987bdec5',
  },
  {
    nombre: 'Claude Code 101',
    fecha: '2026-12-19',
    descripcion: {
      es: 'Primeros pasos con Claude Code, el asistente de programación: explorar un proyecto, editar código y automatizar tareas desde la terminal.',
      en: 'Getting started with Claude Code, the coding assistant: exploring a project, editing code and automating tasks from the terminal.',
    },
    img: '/certificaciones/claude/claude-code-101.webp',
    pdf: '/certificaciones/claude/claude-code-101.pdf',
    url: 'https://academy.claude.com/verify/2d27a3f45cd43995967e3bf502203d54',
  },
  {
    nombre: 'Claude 101',
    fecha: '2026-12-19',
    descripcion: {
      es: 'Fundamentos para usar Claude en el día a día: cómo pedirle las cosas, trabajar con archivos y proyectos y sacar partido a sus funciones.',
      en: 'The basics of using Claude day to day: how to prompt it, work with files and projects and get the most out of its features.',
    },
    img: '/certificaciones/claude/claude-101.webp',
    pdf: '/certificaciones/claude/claude-101.pdf',
    url: 'https://academy.claude.com/verify/96cde04f5f333d85c6b332215b8ae0c1',
  },
  {
    nombre: 'AI capabilities and limitations',
    fecha: '2026-12-19',
    descripcion: {
      es: 'Qué pueden y qué no pueden hacer los modelos de IA, cómo evaluar sus respuestas y cómo usarlos de forma responsable.',
      en: 'What AI models can and cannot do, how to evaluate their answers and how to use them responsibly.',
    },
    img: '/certificaciones/claude/ai-capabilities-and-limitations.webp',
    pdf: '/certificaciones/claude/ai-capabilities-and-limitations.pdf',
    url: 'https://academy.claude.com/verify/f30d1902c69b89a319cd5da434ffcd5f',
  },
]
