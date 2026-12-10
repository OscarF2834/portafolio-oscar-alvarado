export type Profile = 'frontend' | 'data'
export type ProjectFilter = Profile | 'all'

export interface SocialLink {
  label: string
  href: string
}

export interface Project {
  id: string
  title: string
  profile: Profile
  category: string
  tags: string[]
  description: string
  image: string
  imageAlt: string
  initials: string
  accent: string
  featured?: boolean
  link?: SocialLink
}

export interface Diploma {
  id: string
  title: string
  institution: string
  institutionLogo: string
  location: string
  date: string
  description: string
  tags: string[]
  preview: string
  document: string
  accent: string
}

export interface TimelineItem {
  title: string
  organization: string
  period: string
  description: string
  profile?: Profile
}

export interface TechItem {
  name: string
  icon: string
  color: string
  level?: string
}

export interface TechGroup {
  title: string
  items: TechItem[]
}

export const personalInfo = {
  name: 'Óscar Alvarado',
  shortName: 'Óscar Alvarado',
  location: 'Bucaramanga, Colombia',
  email: 'pipesegoviaalvarado@gmail.com',
  phone: '+57 3132341271',
  github: 'https://github.com/OscarF2834',
  whatsapp: 'https://wa.me/573132341271',
  cv: {
    frontend: './cv/CV-Frontend.pdf',
    data: './cv/CV-Datos-IA.pdf',
  },
} as const

export const summaries: Record<Profile, string> = {
  frontend:
    'Tecnólogo en desarrollo de sistemas informáticos y estudiante de Ingeniería de Sistemas. Me enfoco en construir interfaces web claras y fáciles de usar con JavaScript, React, HTML y CSS, además de WordPress. Mi base en backend con Python y FastAPI me permite integrarlas con servicios REST; actualmente refuerzo Java y Spring Boot.',
  data:
    'Analista de datos en formación con enfoque en Python, SQL, Pandas, Spark y machine learning aplicado a problemas reales. Cuento con base en desarrollo web y he trabajado como freelancer en plataformas como Workana.',
}

export const timeline: TimelineItem[] = [
  {
    title: 'Desarrollador Frontend Jr.',
    organization: 'Freelance · Workana',
    period: 'Actualidad',
    description:
      'Desarrollo de interfaces web con HTML, CSS, JavaScript y React. Integración de frontend con servicios REST construidos en Java y Spring Boot.',
    profile: 'frontend',
  },
  {
    title: 'Analista de Datos Jr. e IA',
    organization: 'Proyectos académicos',
    period: 'Actualidad',
    description:
      'Limpieza y análisis exploratorio de datos, procesamiento distribuido y modelos de machine learning y PLN aplicados a problemas reales.',
    profile: 'data',
  },
  {
    title: 'Ingeniería de Sistemas',
    organization: 'Unidades Tecnológicas de Santander',
    period: 'Feb 2025 · en curso',
    description:
      'Formación continua enfocada en desarrollo de software, bases de datos y análisis de datos.',
  },
  {
    title: 'Tecnología en Desarrollo de Sistemas Informáticos',
    organization: 'Unidades Tecnológicas de Santander',
    period: 'Feb 2022 · Nov 2024',
    description:
      'Base sólida en programación, desarrollo web y trabajo en equipo aplicado en proyectos colaborativos.',
  },
  {
    title: 'Inglés B1',
    organization: 'Lenguajes',
    period: 'En progreso',
    description:
      'Comprensión y expresión escrita y oral en nivel intermedio, con aprendizaje continuo.',
  },
]

export const projects: Project[] = [
  {
    id: 'energia',
    title: 'Plataforma de comercio de energía',
    profile: 'frontend',
    category: 'Full stack',
    tags: ['React', 'TypeScript', 'Laravel'],
    description:
      'Mercado de excedentes de energía con catálogo de ofertas, publicación y compra, dashboard de actividad, balance y predicción de excedentes. Frontend en React + TypeScript y backend Laravel, organizados con patrones de diseño.',
    image: './images/projects/energia.webp',
    imageAlt: 'Vista principal de la plataforma de comercio de energía renovable',
    initials: 'EN',
    accent: '#61dafb',
    featured: true,
    link: {
      label: 'Ver código',
      href: 'https://github.com/OscarF2834/Plataforma_Comercio_Energia',
    },
  },
  {
    id: 'tutoia',
    title: 'TutoIA: evaluación de sustentaciones con IA',
    profile: 'data',
    category: 'IA',
    tags: ['Python', 'FastAPI', 'React', 'PLN'],
    description:
      'Plataforma para automatizar la evaluación de sustentaciones de grado con un avatar llamado AURA. Combina PLN, rúbrica institucional y un motor híbrido LLM + heurístico para generar preguntas y actas de desempeño.',
    image: './images/projects/tutoia.webp',
    imageAlt: 'Portada de TutoIA con el avatar evaluador AURA',
    initials: 'IA',
    accent: '#c084fc',
    featured: true,
    link: {
      label: 'Ver código',
      href: 'https://github.com/OscarF2834/TUTOIA',
    },
  },
  {
    id: 'kohonen',
    title: 'Mapas auto-organizados de Kohonen',
    profile: 'data',
    category: 'Data science',
    tags: ['Python', 'NumPy', 'Matplotlib'],
    description:
      'Red SOM implementada desde cero para ordenar datos sin etiquetas. Incluye una demostración interactiva por capítulos, entrenamiento con vecindario gaussiano y visualización de la matriz-U y los grupos aprendidos.',
    image: './images/projects/mapas-kohonen.webp',
    imageAlt: 'Visualización del mapa de Kohonen y su matriz-U',
    initials: 'SM',
    accent: '#22d3ee',
    featured: true,
    link: {
      label: 'Ver código',
      href: 'https://github.com/OscarF2834/MAPAS-KOHONEN',
    },
  },
  {
    id: 'inderbu',
    title: 'Análisis de datos a gran escala: INDERBÚ',
    profile: 'data',
    category: 'Datos',
    tags: ['Python', 'Pandas', 'PySpark', 'Colab'],
    description:
      'Proyecto en equipo con más de 237.000 reservas de escenarios deportivos. Limpieza, análisis exploratorio y visualización de patrones; procesamiento distribuido con MapReduce y Apache Spark.',
    image: './images/projects/inderbu.webp',
    imageAlt: 'Panel de análisis de las reservas de escenarios deportivos del INDERBÚ',
    initials: 'DB',
    accent: '#60a5fa',
  },
  {
    id: 'restaurante',
    title: 'Aplicación web para restaurante',
    profile: 'frontend',
    category: 'Full stack',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Spring Boot'],
    description:
      'Interfaz web para un restaurante desarrollada con HTML, CSS y JavaScript, conectada a un backend en Java y Spring Boot mediante controladores REST y microservicios.',
    image: './images/projects/restaurante.webp',
    imageAlt: 'Sitio web del restaurante con su portada y menú',
    initials: 'RS',
    accent: '#fbbf24',
    link: {
      label: 'Ver demo',
      href: 'https://restauranteparcialfinal2.onrender.com/',
    },
  },
  {
    id: 'weka',
    title: 'Impacto digital de Instagram Stories',
    profile: 'data',
    category: 'Data mining',
    tags: ['WEKA', 'Python', 'Clasificación'],
    description:
      'Investigación sobre negocios gastronómicos de Bucaramanga con cerca de 10.000 instancias. Preparación de datos y ejecución de seis algoritmos de clasificación, con detección de fuga de datos en una variable derivada.',
    image: './images/projects/weka.webp',
    imageAlt: 'Visual de referencia del proyecto de data mining sobre Instagram Stories',
    initials: 'IG',
    accent: '#fb7185',
  },
]

export const diplomas: Diploma[] = [
  {
    id: 'tecnologo-uts',
    title: 'Tecnólogo en Desarrollo de Sistemas Informáticos',
    institution: 'Unidades Tecnológicas de Santander',
    institutionLogo: './logos/uts.png',
    location: 'Bucaramanga, Santander',
    date: 'Abril de 2025',
    description:
      'Título de tecnólogo otorgado por la UTS tras culminar la formación en desarrollo de software, bases de datos, redes y fundamentos de ingeniería de sistemas.',
    tags: ['UTS', 'Tecnología', '2025'],
    preview: './diplomas/previews/tecnologo-desarrollo-sistemas-uts.webp',
    document: './diplomas/tecnologo-desarrollo-sistemas-uts.pdf',
    accent: '#60a5fa',
  },
  {
    id: 'tecnico-sena',
    title: 'Técnico en Contabilización de Operaciones Comerciales y Financieras',
    institution: 'Servicio Nacional de Aprendizaje · SENA',
    institutionLogo: './logos/sena.png',
    location: 'Floridablanca, Santander',
    date: 'Noviembre de 2021',
    description:
      'Formación técnica orientada al registro contable, el manejo de información comercial y financiera y el apoyo a procesos administrativos y de control.',
    tags: ['SENA', 'Técnico', '2021'],
    preview: './diplomas/previews/tecnico-contabilidad-sena.webp',
    document: './diplomas/tecnico-contabilidad-sena.pdf',
    accent: '#22c55e',
  },
  {
    id: 'bachiller-gabriela-mistral',
    title: 'Bachiller Técnico en Contabilización de Operaciones Comerciales y Financieras',
    institution: 'Instituto Empresarial Gabriela Mistral',
    institutionLogo: './logos/gabriela-mistral.png',
    location: 'Floridablanca, Santander',
    date: 'Noviembre de 2021',
    description:
      'Título de bachiller técnico con especialidad en contabilización de operaciones comerciales y financieras, otorgado al culminar la educación media técnica.',
    tags: ['Media técnica', 'Bachillerato', '2021'],
    preview: './diplomas/previews/bachiller-tecnico-gabriela-mistral.webp',
    document: './diplomas/bachiller-tecnico-gabriela-mistral.pdf',
    accent: '#f59e0b',
  },
]

export const techGroups: TechGroup[] = [
  {
    title: 'Frontend',
    items: [
      {
        name: 'React',
        icon: 'react',
        color: '#61dafb',
        level: 'Intermedio–avanzado',
      },
      { name: 'TypeScript', icon: 'typescript', color: '#5aa9ff' },
      { name: 'JavaScript', icon: 'javascript', color: '#f7df1e' },
      { name: 'HTML5', icon: 'html5', color: '#e34f26' },
      { name: 'CSS3', icon: 'css', color: '#3b9dff' },
      { name: 'WordPress', icon: 'wordpress', color: '#7db0d5' },
    ],
  },
  {
    title: 'Datos',
    items: [
      { name: 'SQL', icon: 'sql', color: '#7dd3fc' },
      { name: 'Pandas', icon: 'pandas', color: '#c084fc' },
      { name: 'NumPy', icon: 'numpy', color: '#6c9bff' },
      { name: 'PySpark', icon: 'apachespark', color: '#f07a3c' },
      { name: 'Google Colab', icon: 'googlecolab', color: '#f9ab00' },
      { name: 'WEKA', icon: 'weka', color: '#22d3ee' },
      { name: 'Machine Learning', icon: 'machine-learning', color: '#a78bfa' },
      { name: 'PLN', icon: 'pln', color: '#f472b6' },
    ],
  },
  {
    title: 'IA',
    items: [
      { name: 'OpenCode', icon: 'opencode', color: '#f4f4f5' },
      { name: 'Claude', icon: 'claude', color: '#d97757' },
      { name: 'ChatGPT', icon: 'chatgpt', color: '#f4f4f5' },
    ],
  },
  {
    title: 'Backend y bases de datos',
    items: [
      { name: 'Python', icon: 'python', color: '#6ab0e8' },
      { name: 'FastAPI', icon: 'fastapi', color: '#2dd4bf' },
      { name: 'MySQL', icon: 'mysql', color: '#5aa9d6' },
      { name: 'REST APIs', icon: 'rest', color: '#4ade80' },
    ],
  },
  {
    title: 'En aprendizaje',
    items: [
      { name: 'Java', icon: 'java', color: '#f89820' },
      { name: 'Spring Boot', icon: 'springboot', color: '#6db33f' },
    ],
  },
  {
    title: 'Herramientas',
    items: [
      { name: 'Git', icon: 'git', color: '#f05032' },
      { name: 'GitHub', icon: 'github', color: '#e5e7eb' },
      { name: 'Linux', icon: 'linux', color: '#fcc624' },
      { name: 'Windows', icon: 'windows', color: '#38bdf8' },
    ],
  },
]

export const navItems = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Perfil', href: '#perfil' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Tecnologías', href: '#tecnologias' },
  { label: 'Diplomas', href: '#diplomas' },
  { label: 'Contacto', href: '#contacto' },
]
