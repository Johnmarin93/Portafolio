<template>
  <section class="hero-section min-vh-100 d-flex">
    <div class="container d-flex flex-column">
      <div class="row flex-grow-1 align-items-end flex-column-reverse flex-md-row gx-5 gy-4">
        <div class="col-12 col-md-7 text-center text-md-start pt-5 pb-md-4">
          <p class="hero-greeting text-uppercase">Soy desarrollador</p>
          <h1 class="hero-name">Hola, soy John</h1>
          <h2 class="hero-tagline">Desarrollo software robusto y experiencias interactivas.</h2>
          <p class="hero-description">
            "Soy un desarrollador de software apasionado, especializado en diseñar sistemas de
            información robustos y experiencias digitales excepcionales. Me enfoco en transformar
            flujos complejos en aplicaciones eficientes, escalables y centradas en el usuario."
          </p>

          <div
            class="hero-buttons d-flex flex-column flex-sm-row flex-wrap justify-content-center justify-content-md-start gap-3 mt-4"
          >
            <!-- Botón Correo -->
            <a href="mailto:johnmarinv93@gmail.com" class="btn btn-social" title="Enviar Correo">
              <img src="../assets/iconos/email.png" alt="Email" class="btn-custom-icon" />
              <span>johnmarinv93@gmail.com</span>
            </a>
            <!-- Botón LinkedIn -->
            <a
              href="https://www.linkedin.com/in/johnmarinv93/"
              target="_blank"
              class="btn btn-social"
              title="LinkedIn"
            >
              <img src="../assets/iconos/linkedin.png" alt="LinkedIn" class="btn-custom-icon" />
              <span>LinkedIn</span>
            </a>
            <!-- Botón GitHub -->
            <a
              href="https://github.com/Johnmarin93"
              target="_blank"
              class="btn btn-social"
              title="GitHub"
            >
              <img src="../assets/iconos/github.png" alt="GitHub" class="btn-custom-icon" />
              <span>GitHub</span>
            </a>
            <!-- Botón Descargar CV -->
            <a
              href="../assets/documentos/CV_John_Marin_3011B.pdf"
              class="btn btn-social btn-cv"
              title="Descargar Currículum"
              download="CV_John_Marin_3011B.pdf"
            >
              <img src="../assets/iconos/cv.png" alt="CV" class="btn-custom-icon" />
              <span>Descargar CV</span>
            </a>
          </div>
        </div>

        <div class="col-12 col-md-5 align-self-md-stretch hero-photo-col">
          <img src="../assets/perfil.png" alt="Foto de John" class="hero-image" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup></script>

<style scoped>
.hero-section {
  background-color: #060913;
  color: #ffffff;
  font-family:
    system-ui,
    -apple-system,
    BlinkMacSystemFont,
    sans-serif;
  overflow: hidden;
}

.hero-greeting {
  font-size: 0.8rem;
  color: #818cf8;
  font-weight: 700;
  letter-spacing: 2px;
  margin-bottom: 12px;
}

.hero-name {
  font-size: 4rem;
  font-weight: 800;
  color: #ffffff;
  margin-bottom: 8px;
}

.hero-tagline {
  font-size: 2.5rem;
  font-weight: 700;
  color: #94a3b8;
  margin-bottom: 24px;
}

@media (max-width: 768px) {
  .hero-name {
    font-size: 2.8rem;
  }
  .hero-tagline {
    font-size: 1.8rem;
  }
}

.hero-description {
  font-size: 1.1rem;
  line-height: 1.7;
  color: #94a3b8;
  max-width: 540px;
}

.hero-photo-col {
  position: relative;
  min-height: 360px;
}

.hero-image {
  position: absolute;
  inset: 0;
  width: 120%;
  height: 100%;
  object-fit: contain;
  object-position: center bottom;
}

@media (min-width: 768px) {
  .hero-image {
    object-fit: cover;
  }
}

.btn-hero-primary {
  background-color: #3b82f6;
  color: #ffffff;
  font-weight: 600;
  padding: 12px 28px;
  border-radius: 8px;
  border: none;
  transition: all 0.3s ease;
}

.btn-hero-primary:hover {
  background-color: #2563eb;
  transform: translateY(-2px);
}

.btn-hero-secondary {
  background-color: transparent;
  color: #ffffff;
  font-weight: 600;
  padding: 12px 28px;
  border-radius: 8px;
  border: 1px solid #1e293b;
  transition: all 0.3s ease;
}

.btn-hero-secondary:hover {
  background-color: #0f172a;
  border-color: #3b82f6;
  transform: translateY(-2px);
}

.tech-stack-container {
  text-align: inherit;
}

.tech-stack-title {
  font-size: 0.75rem;
  letter-spacing: 2px;
  color: #64748b;
  font-weight: 700;
  margin-bottom: 16px;
}

.tech-icons-row {
  align-items: center;
}

.tech-icon-item {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  filter: grayscale(20%) opacity(80%);
}

.tech-icon-item img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.tech-icon-item:hover {
  filter: grayscale(0%) opacity(100%);
  transform: translateY(-4px);
}

.btn-social {
  background-color: #131b2e;
  color: #94a3b8;
  font-weight: 600;
  font-size: 0.95rem;
  padding: 3px 7px;
  border-radius: 8px;
  border: 1px solid #1e293b;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  white-space: nowrap;
  transition: all 0.3s ease;
}

.btn-social:hover {
  background-color: #1e293b;
  border-color: #3b82f6;
  color: #ffffff;
  transform: translateY(-2px);
}

.btn-custom-icon {
  width: 20px;
  height: 20px;
  object-fit: contain;
}

.btn-cv {
  background: linear-gradient(135deg, #1e293b, #131b2e);
  border-color: #334155;
}

.btn-cv:hover {
  background: linear-gradient(135deg, #3b82f6, #6366f1);
  border-color: transparent;
}
</style>
