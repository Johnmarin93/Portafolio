<template>
  <section class="projects-section py-5" id="projects" aria-labelledby="projects-heading">
    <div class="container py-4">
      <!-- Cabecera de la sección -->
      <header class="text-center text-md-start mb-5">
        <p class="projects-subtitle text-uppercase">Portafolio</p>
        <h2 class="projects-title" id="projects-heading">Sistemas y Proyectos Destacados</h2>
      </header>

      <div class="row g-4">
        <div v-for="project in projects" :key="project.id" class="col-12 col-md-6 col-lg-4">
          <article class="project-card h-100">
            <div class="project-image-container">
              <img
                :src="project.image"
                :alt="`Vista previa del proyecto ${project.title}`"
                class="project-img"
                width="800"
                height="1000"
                loading="lazy"
                decoding="async"
              />
              <div v-if="hasLink(project.link)" class="project-overlay">
                <a
                  :href="project.link"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-view-project"
                  :aria-label="`Ver proyecto ${project.title} (se abre en una pestaña nueva)`"
                >
                  Ver proyecto ↗
                </a>
                <a
                  v-if="hasLink(project.repo)"
                  :href="project.repo"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-view-code"
                >
                  Código
                </a>
              </div>
            </div>

            <!-- Información -->
            <div class="project-body d-flex flex-column justify-content-between">
              <div>
                <span class="project-type text-uppercase">{{ project.type }}</span>
                <h3 class="project-card-title mt-1">{{ project.title }}</h3>
                <p class="project-description mt-2" :title="project.description">
                  {{ project.description }}
                </p>
              </div>

              <div class="mt-3">
                <ul class="project-tags list-unstyled mb-0" aria-label="Tecnologías utilizadas">
                  <li v-for="tech in project.technologies" :key="tech" class="badge-tech">
                    {{ tech }}
                  </li>
                </ul>
                <p v-if="!hasLink(project.link)" class="project-soon mt-3 mb-0">
                  Enlace disponible próximamente
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import projects from '../data/projects.js'

const hasLink = (url) => Boolean(url) && url !== '#'
</script>

<style scoped>
/* ---------- Variables de color ---------- */
.projects-section {
  --bg: #0a0e20; /* azul marino muy oscuro */
  --card: #111a2e; /* un tono más claro para que la tarjeta se distinga */
  --border: #1e293b;
  --accent: #3b82f6;
  --accent-hover: #2563eb;
  --indigo: #6366f1;
  --indigo-soft: #818cf8;
  --muted: #94a3b8;
  --tag-bg: #172237;
  --tag-border: #24334d;
  --img-bg: #060a16;

  background-color: var(--bg);
  color: #ffffff;
  font-family:
    system-ui,
    -apple-system,
    'Segoe UI',
    sans-serif;
}

/* ---------- Cabecera ---------- */
.projects-subtitle {
  font-size: 0.75rem;
  color: var(--indigo);
  font-weight: 700;
  letter-spacing: 2px;
}

.projects-title {
  font-size: clamp(1.7rem, 4vw, 2.2rem);
  font-weight: 800;
  color: #ffffff;
}

/* ---------- Tarjeta ---------- */
.project-card {
  background-color: var(--card);
  border: 1px solid var(--border);
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition:
    transform 0.3s ease,
    border-color 0.3s ease,
    box-shadow 0.3s ease;
}

.project-card:hover,
.project-card:focus-within {
  transform: translateY(-6px);
  border-color: var(--accent);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.5);
}

/* ---------- Imagen ---------- */
.project-image-container {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  background-color: var(--img-bg);
}

.project-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  transition: transform 0.5s ease;
}

.project-card:hover .project-img {
  transform: scale(1.03);
}

/* ---------- Overlay ---------- */
.project-overlay {
  position: absolute;
  inset: 0;
  background: rgba(6, 8, 20, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.project-card:hover .project-overlay,
.project-card:focus-within .project-overlay {
  opacity: 1;
}

.btn-view-project,
.btn-view-code {
  font-weight: 600;
  font-size: 0.9rem;
  padding: 10px 20px;
  border-radius: 8px;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease;
}

.btn-view-project {
  background-color: var(--accent);
  color: #ffffff;
  border: 1px solid var(--accent);
}

.btn-view-project:hover {
  background-color: var(--accent-hover);
  border-color: var(--accent-hover);
  color: #ffffff;
}

.btn-view-code {
  background-color: transparent;
  color: #ffffff;
  border: 1px solid #475569;
}

.btn-view-code:hover {
  border-color: var(--accent);
  color: #ffffff;
}

@media (hover: none) {
  .project-overlay {
    opacity: 1;
    align-items: flex-end;
    padding: 14px;
    background: linear-gradient(to top, rgba(6, 8, 20, 0.92) 0%, rgba(6, 8, 20, 0) 55%);
  }
}

/* ---------- Cuerpo ---------- */
.project-body {
  padding: 24px;
  flex-grow: 1;
}

.project-type {
  font-size: 0.75rem;
  color: var(--indigo-soft);
  font-weight: 600;
  letter-spacing: 1px;
}

.project-card-title {
  font-size: 1.35rem;
  font-weight: 700;
  color: #ffffff;
}

/* Limita la descripción a 4 líneas para que las tarjetas queden parejas */
.project-description {
  font-size: 0.95rem;
  color: var(--muted);
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 7;
  line-clamp: 7;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* ---------- Etiquetas ---------- */
.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 0;
}

.badge-tech {
  background-color: var(--tag-bg);
  color: #cbd5e1;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 6px 14px;
  border-radius: 20px;
  border: 1px solid var(--tag-border);
}

.project-soon {
  font-size: 0.8rem;
  color: var(--muted);
  font-style: italic;
}

@media (prefers-reduced-motion: reduce) {
  .project-card,
  .project-img,
  .project-overlay {
    transition: none;
  }

  .project-card:hover,
  .project-card:focus-within {
    transform: none;
  }

  .project-card:hover .project-img {
    transform: none;
  }
}
</style>
