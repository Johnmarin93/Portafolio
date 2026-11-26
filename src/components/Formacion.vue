<template>
  <section class="education-section py-5" id="formacion">
    <div class="container py-4">
      <div class="row g-5">
        <div class="col-12 col-lg-7">
          <div class="text-center text-md-start mb-4">
            <p class="section-subtitle text-uppercase">Educación</p>
            <h2 class="section-title">Formación Académica</h2>
          </div>

          <div class="edu-timeline mt-4">
            <div v-for="study in studies" :key="study.id" class="edu-item">
              <div class="timeline-dot"></div>

              <div class="edu-card">
                <div
                  class="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-2"
                >
                  <div>
                    <h3 class="edu-title">{{ study.title }}</h3>
                    <span class="edu-institution">{{ study.institution }}</span>
                  </div>
                  <span class="edu-duration">{{ study.duration }}</span>
                </div>

                <p v-if="study.description" class="edu-description mt-3">
                  {{ study.description }}
                </p>

                <div v-if="study.highlights?.length" class="edu-highlights mt-3">
                  <span
                    v-for="highlight in study.highlights"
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

        <div class="col-12 col-lg-5">
          <div class="text-center text-md-start mb-4">
            <p class="section-subtitle text-uppercase">Aprendizaje continuo</p>
            <h2 class="section-title">Cursos y Certificaciones</h2>
            <p class="section-text mt-3">
              Complemento mi formación con cursos especializados para mantenerme al día con las
              tecnologías que uso en mis proyectos.
            </p>
          </div>

          <div class="d-flex flex-column gap-3 mt-4">
            <div v-for="course in courses" :key="course.id" class="course-card">
              <div class="d-flex justify-content-between align-items-start gap-3">
                <div>
                  <h4 class="course-title">{{ course.title }}</h4>
                  <span class="course-meta">{{ course.institution }} · {{ course.year }}</span>
                </div>
                <a
                  v-if="course.link"
                  :href="course.link"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="course-link"
                >
                  Ver certificado
                </a>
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

// Formación académica
const studies = ref([
  {
    id: 1,
    title: 'Ingeniería de Sistemas y computación',
    institution: 'Universidad Tecnológica Pereira',
    duration: '2018 - 2023',
    description:
      'Ingenieria de software, comunicaciones,sistemas operativos, compiladores, IA, gerencia de proyectos.',
    highlights: [
      'Desarrollo de software',
      'Telecomunicaciones',
      'IA',
      'Bases de datos',
      'Gestión de proyectos',
    ],
  },
  {
    id: 2,
    title: 'Tecnólogo en Análisis y Desarrollo de Sistemas de Información',
    institution: 'SENA',
    duration: '2010 - 2012',
    description: 'Analisis, diseño, desarrollo, matenimiento y pruebas de sistemas de información.',
    highlights: [
      'Diagramas UML',
      'Diseño de software',
      'Desarrollo de software',
      'Pruebas de software',
      'Gestión de proyectos',
    ],
  },
  {
    id: 3,
    title: 'Bachiller Técnico con Especialidad en Electrónica',
    institution: 'Educativa Pablo Sexto',
    duration: '2005 - 2010',
    description: 'Bachillerato técnico con enfoque en electrónica',
    highlights: ['circuitos electrónicos', 'Emprendimiento', 'proyectos de electrónica'],
  },
])

// Cursos y certificaciones
const courses = ref([
  {
    id: 1,
    title: 'NodeJS: De cero a experto',
    institution: 'Udemy',
    year: '2025',
    link: '',
  },
  {
    id: 2,
    title: 'Diplomado en Desarrollo de Software',
    institution: 'Inst Comfamiliar Risaralda',
    year: '2024',
    link: '',
  },
  {
    id: 3,
    title: 'Desarrollo de Apps Móviles',
    institution: 'Google,',
    year: '2024',
    link: '',
  },
  {
    id: 4,
    title: 'Lenguaje de programación JavaScript',
    institution: 'Universidad Distrital Francisco José Caldas',
    year: '2023',
    link: '',
  },
])
</script>

<style scoped>
.education-section {
  background-color: #060913;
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

/* --- LÍNEA DE TIEMPO DE ESTUDIOS --- */
.edu-timeline {
  position: relative;
  border-left: 2px solid #1e293b;
  padding-left: 24px;
  margin-left: 8px;
}

.edu-item {
  position: relative;
  margin-bottom: 32px;
}

.edu-item:last-child {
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

.edu-card {
  background-color: #0b1120;
  border: 1px solid #1e293b;
  border-radius: 14px;
  padding: 24px;
  transition: border-color 0.3s ease;
}

.edu-card:hover {
  border-color: #3b82f6;
}

.edu-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #ffffff;
  margin: 0;
}

.edu-institution {
  font-size: 0.95rem;
  color: #818cf8;
  font-weight: 600;
}

.edu-duration {
  font-size: 0.85rem;
  background-color: #172237;
  color: #cbd5e1;
  padding: 4px 12px;
  border-radius: 6px;
  font-weight: 600;
  border: 1px solid #24334d;
  white-space: nowrap;
}

.edu-description {
  font-size: 0.95rem;
  color: #94a3b8;
  line-height: 1.6;
  margin: 0;
}

.edu-highlights {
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

/* --- TARJETAS DE CURSOS --- */
.course-card {
  background-color: #0b1120;
  border: 1px solid #1e293b;
  border-radius: 12px;
  padding: 18px 20px;
  transition: all 0.3s ease;
}

.course-card:hover {
  border-color: #818cf8;
  transform: translateY(-3px);
}

.course-title {
  font-size: 1rem;
  font-weight: 700;
  color: #ffffff;
  margin: 0;
}

.course-meta {
  font-size: 0.85rem;
  color: #94a3b8;
}

.course-link {
  flex-shrink: 0;
  font-size: 0.8rem;
  font-weight: 600;
  color: #60a5fa;
  text-decoration: none;
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid rgba(59, 130, 246, 0.3);
  background-color: rgba(59, 130, 246, 0.08);
  transition: border-color 0.3s ease;
}

.course-link:hover,
.course-link:focus-visible {
  border-color: #60a5fa;
}
</style>
