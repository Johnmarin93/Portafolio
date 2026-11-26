<template>
  <footer class="footer-section">
    <div class="footer-line"></div>
    <div class="container text-center">
      <p class="footer-copy mb-0">© 2026 John Marín. Todos los derechos reservados.</p>
    </div>
  </footer>
</template>

<style scoped>
.footer-section {
  background-color: #060913;
  padding: 2rem 0 5rem;
  font-family:
    system-ui,
    -apple-system,
    sans-serif;
}

/* Línea con margen a cada lado (no llega a los bordes de la pantalla) */
.footer-line {
  height: 1px;
  background-color: #1e293b;
  margin: 0 clamp(1rem, 5vw, 4rem) 1.5rem;
}

.footer-copy {
  color: #64748b;
  font-size: 0.85rem;
}
</style>
