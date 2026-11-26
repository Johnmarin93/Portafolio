<template>
  <section class="experience-section py-5" id="experience">
    <div class="container py-4">
      <div class="row g-5">
        <div class="col-12 col-lg-5">
          <div class="text-center text-md-start mb-4">
            <p class="section-subtitle text-uppercase">Mis Herramientas</p>
            <h2 class="section-title">Stack Técnico</h2>
            <p class="section-text mt-3">
              He consolidado un ecosistema tecnológico sólido que me permite moverme con fluidez
              entre el diseño de bases de datos relacionales, la programación lógica del servidor y
              la creación de interfaces de usuario interactivas.
            </p>
          </div>
          <div class="row g-3 tech-grid mt-2">
            <div
              v-for="tech in coreTechs"
              :key="tech.name"
              class="col-6 col-sm-4 col-md-3 col-lg-4"
            >
              <div class="tech-card" :title="tech.name">
                <img :src="tech.icon" :alt="tech.name" class="tech-img" />
                <span class="tech-name mt-2">{{ tech.name }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="col-12 col-lg-7">
          <div class="text-center text-md-start mb-4">
            <p class="section-subtitle text-uppercase">Trayectoria</p>
            <h2 class="section-title">Experiencia Laboral</h2>
          </div>

          <div class="work-timeline mt-4">
            <div v-for="job in workExperience" :key="job.id" class="work-item">
              <div class="timeline-dot"></div>

              <div class="work-card">
                <div
                  class="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-2"
                >
                  <div>
                    <h3 class="job-role">{{ job.role }}</h3>
                    <span class="job-company">{{ job.company }}</span>
                  </div>
                  <span class="job-duration">{{ job.duration }}</span>
                </div>

                <p class="job-description mt-3">
                  {{ job.description }}
                </p>

                <div class="job-highlights mt-3">
                  <span
                    v-for="highlight in job.highlights"
                    :key="highlight"
                    class="badge-highlight"
                  >
                    {{ highlight }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

// Herramientas
const coreTechs = ref([
  { name: 'HTML5', icon: new URL('../assets/iconos/html.png', import.meta.url).href },
  { name: 'CSS3', icon: new URL('../assets/iconos/css.png', import.meta.url).href },
  { name: 'JavaScript', icon: new URL('../assets/iconos/js.png', import.meta.url).href },
  { name: 'Vue.js', icon: new URL('../assets/iconos/vue.png', import.meta.url).href },
  { name: 'React', icon: new URL('../assets/iconos/react.png', import.meta.url).href },
  { name: 'Node.js', icon: new URL('../assets/iconos/nodejs.png', import.meta.url).href },
  { name: 'PostgreSQL', icon: new URL('../assets/iconos/postgresql.png', import.meta.url).href },
  { name: 'MongoDB', icon: new URL('../assets/iconos/mongodb.png', import.meta.url).href },
])

// Historial laboral
const workExperience = ref([
  {
    id: 1,
    role: 'Desarrollador Full Stack',
    company: 'Freelance / Proyectos Independientes',
    duration: '2025 - Presente',
    description:
      'Diseño e implemento soluciones digitales a medida, incluyendo plataformas de comercio electrónico (E-commerce) orientadas al sector turismo y comercial, además del desarrollo de sistemas de información dinámicos orientados al entretenimiento y gamificación. Enfocado en la optimización de rendimiento, diseño responsivo y gestión de bases de datos.',
    highlights: [
      'Full Stack Development',
      'Sistemas de Información',
      'E-commerce & Landing Pages',
      'Vue 3 & React',
    ],
  },
  {
    id: 2,
    role: 'Ingeniero de Telecomunicaciones',
    company: 'Credibanco',
    duration: '2023 - Presente',
    description:
      'Responsable de la administración, soporte y optimización de la infraestructura de redes y conectividad para los comercios aliados en el Eje Cafetero. Garantizo la alta disponibilidad y seguridad en la transmisión de datos para transacciones críticas de pago electrónico a través de configuraciones avanzadas de routing y switching.',
    highlights: [
      'Infraestructura de Redes',
      'Enrutamiento (Routing & Switching)',
      'Seguridad de Datos',
      'Disponibilidad de Sistemas',
    ],
  },
])
</script>

<style scoped>
.experience-section {
  background-color: #0a0e20;
  color: #ffffff;
  font-family:
    system-ui,
    -apple-system,
    sans-serif;
}

.section-subtitle {
  font-size: 0.75rem;
  color: #818cf8;
  font-weight: 700;
  letter-spacing: 2px;
}

.section-title {
  font-size: 2.2rem;
  font-weight: 800;
}

.section-text {
  color: #94a3b8;
  font-size: 1rem;
  line-height: 1.6;
}

.tech-card {
  background-color: #0b1120;
  border: 1px solid #1e293b;
  border-radius: 12px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  height: 110px;
}

.tech-card:hover {
  border-color: #818cf8;
  transform: translateY(-4px);
}

.tech-img {
  width: 36px;
  height: 36px;
  object-fit: contain;
}

.tech-name {
  font-size: 0.85rem;
  color: #cbd5e1;
  font-weight: 600;
}

.work-timeline {
  position: relative;
  border-left: 2px solid #1e293b;
  padding-left: 24px;
  margin-left: 8px;
}

.work-item {
  position: relative;
  margin-bottom: 32px;
}

.work-item:last-child {
  margin-bottom: 0;
}

.timeline-dot {
  position: absolute;
  left: -31px;
  top: 24px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: #3b82f6;
  border: 2px solid #060913;
  box-shadow: 0 0 10px rgba(59, 130, 246, 0.8);
}

.work-card {
  background-color: #0b1120;
  border: 1px solid #1e293b;
  border-radius: 14px;
  padding: 24px;
  transition: border-color 0.3s ease;
}

.work-card:hover {
  border-color: #3b82f6;
}

.job-role {
  font-size: 1.25rem;
  font-weight: 700;
  color: #ffffff;
  margin: 0;
}

.job-company {
  font-size: 0.95rem;
  color: #818cf8;
  font-weight: 600;
}

.job-duration {
  font-size: 0.85rem;
  background-color: #172237;
  color: #cbd5e1;
  padding: 4px 12px;
  border-radius: 6px;
  font-weight: 600;
  border: 1px solid #24334d;
}

.job-description {
  font-size: 0.95rem;
  color: #94a3b8;
  line-height: 1.6;
  margin: 0;
}

.job-highlights {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.badge-highlight {
  background-color: rgba(59, 130, 246, 0.08);
  color: #60a5fa;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 4px;
  border: 1px solid rgba(59, 130, 246, 0.2);
}
</style>
