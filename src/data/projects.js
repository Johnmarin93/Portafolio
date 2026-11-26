import pollaImg from '../assets/proyectos/polla.png'
import bidaiaImg from '../assets/proyectos/bidaia.jpeg'
import floralImg from '../assets/proyectos/floral.jpeg'

const projects = [
  {
    id: 1,
    title: 'Polla Mundialista 2026',
    type: 'Aplicación web',
    description:
      'Aplicación web para gestionar una polla del Mundial 2026: los usuarios se registran, consultan la información de los partidos, ingresan sus pronósticos, ven su posición en el ranking y administran su cuenta. Incluye autenticación con roles, panel de administración de usuarios y partidos, y cálculo automático de puntos según las reglas del concurso.',
    image: pollaImg,
    technologies: [
      'React.js',
      'Bootstrap',
      'Node.js',
      'Express',
      'Supabase (PostgreSQL)',
      'JWT',
      'bcrypt',
      'Git y GitHub',
    ],
    link: 'https://lapollamundialista2026.netlify.app/',
    repo: 'https://github.com/Johnmarin93/Polla_Mundial_2026',
  },
  {
    id: 2,
    title: 'Sitio web corporativo para Bidaia',
    type: 'Página web',
    description:
      'Diseño y desarrollo del sitio web de Bidaia, una agencia de viajes, pensado para reservas directas. Incluye módulos dinámicos para explorar paquetes, destinos y salidas grupales, y un sistema de cotizaciones integrado para solicitar presupuestos sin salir de la página. Interfaz limpia y responsive que refleja la "Experiencia Bidaia".',
    image: bidaiaImg,
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
    link: 'https://bidaia.com.co/',
    repo: 'https://github.com/Johnmarin93/BidaiaPage',
  },
  {
    id: 3,
    title: 'Landing page para Floral Dream NY',
    type: 'Landing page',
    description:
      'Landing page moderna y minimalista para un negocio de diseño floral premium. Con enfoque responsive, se adapta a celulares, tablets y computadores, y está optimizada para la conversión con llamados a la acción claros. Incluye una galería fotográfica fluida para mostrar los arreglos y un formulario de contacto directo para recibir pedidos y consultas.',
    image: floralImg,
    technologies: ['Vue 3', 'Bootstrap'],
    link: 'https://floraldreamny.netlify.app/',
    repo: 'https://github.com/Johnmarin93/Floral-Dream',
  },
]

export default projects
