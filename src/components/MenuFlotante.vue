<template>
  <nav class="floating-nav" aria-label="Navegación principal">
    <a
      v-for="item in items"
      :key="item.id"
      :href="item.href"
      class="nav-item"
      :class="{ 'is-active': active === item.id }"
      :title="item.label"
      :aria-label="item.label"
      :aria-current="active === item.id ? 'page' : undefined"
      @click.prevent="goTo(item)"
    >
      <svg
        class="nav-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
        v-html="item.icon"
      ></svg>
    </a>
  </nav>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const items = [
  {
    id: 'inicio',
    label: 'Inicio',
    href: '#inicio',
    selector: '.hero-section',
    icon: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  },
  {
    id: 'experience',
    label: 'Experiencia',
    href: '#experience',
    selector: '#experience',
    icon: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/>',
  },
  {
    id: 'formacion',
    label: 'Formación',
    href: '#formacion',
    selector: '#formacion',
    icon: '<path d="M22 9 12 4 2 9l10 5 10-5z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5"/><path d="M22 9v6"/>',
  },
  {
    id: 'projects',
    label: 'Proyectos',
    href: '#projects',
    selector: '#projects',
    icon: '<path d="m8 8-4 4 4 4"/><path d="m16 8 4 4-4 4"/><path d="m13.5 5-3 14"/>',
  },
]

const active = ref('inicio')
const targets = new Map()
let observer

const goTo = (item) => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const behavior = reduce ? 'auto' : 'smooth'
  if (item.id === 'inicio') {
    window.scrollTo({ top: 0, behavior })
    return
  }
  document.querySelector(item.selector)?.scrollIntoView({ behavior })
}

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) active.value = targets.get(entry.target)
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  )

  items.forEach((item) => {
    const el = document.querySelector(item.selector)
    if (el) {
      targets.set(el, item.id)
      observer.observe(el)
    }
  })
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<style scoped>
.floating-nav {
  position: fixed;
  left: 50%;
  bottom: calc(0.875rem + env(safe-area-inset-bottom, 0px));
  transform: translateX(-50%);
  z-index: 1000;

  display: flex;
  align-items: center;
  gap: 3px;
  max-width: calc(100% - 2rem);
  padding: 6px;

  background-color: rgba(19, 27, 46, 0.85);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  border: 1px solid #1e293b;
  border-radius: 999px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5);
}

.nav-item {
  width: 58px;
  height: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  color: #94a3b8;
  text-decoration: none;
  transition:
    background-color 0.3s ease,
    color 0.3s ease;
}

.nav-item:hover,
.nav-item:focus-visible {
  color: #ffffff;
  background-color: rgba(255, 255, 255, 0.06);
}

/* Sección activa */
.nav-item.is-active {
  color: #60a5fa;
  background-color: rgba(59, 130, 246, 0.18);
}

.nav-icon {
  width: 24px;
  height: 24px;
}

@media (max-width: 400px) {
  .nav-item {
    width: 52px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .nav-item {
    transition: none;
  }
}
</style>
