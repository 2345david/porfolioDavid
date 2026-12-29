<template>
  <div class="ic-card">
    <div class="ic-card__top">
      <p class="ic-card__issuer">
        <span class="ic-spark" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" /></svg>
        </span>
        Claude Academy
      </p>
      <p class="ic-card__count">{{ ui('claudeResumen', { n: insignias.length }) }}</p>
    </div>

    <h3 class="ic-card__title">{{ ui('claudeTitulo') }}</h3>

    <button type="button" class="ic-stack" :aria-label="ui('claudeVer')" @click="abrir">
      <img
        v-for="(b, i) in insignias"
        :key="b.pdf"
        :src="b.img"
        alt=""
        width="720"
        height="492"
        loading="lazy"
        :style="{ '--i': i }"
      />
    </button>

    <ul class="tags" role="list">
      <li class="tag">Claude</li>
      <li class="tag">Claude Code</li>
      <li class="tag">MCP</li>
      <li class="tag">{{ ui('claudeTagIA') }}</li>
    </ul>

    <div class="ic-card__foot">
      <button type="button" class="ic-open" @click="abrir">
        {{ ui('claudeVer') }}
        <span aria-hidden="true">→</span>
      </button>
    </div>

    <dialog ref="dialog" class="ic-dialog" :aria-labelledby="'ic-title'" @close="alCerrar" @click="clickFuera">
      <div class="ic-panel">
        <header class="ic-head">
          <div>
            <p class="ic-head__brand">
              <span class="ic-spark" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" /></svg>
              </span>
              Claude Academy
            </p>
            <h2 id="ic-title" class="ic-head__title">{{ ui('claudeModalTitulo') }}</h2>
            <p class="ic-head__lead">{{ ui('claudeModalLead') }}</p>
          </div>
          <button type="button" class="ic-close" :aria-label="ui('cerrar')" @click="cerrar">
            <UiIcon name="close" />
          </button>
        </header>

        <ul class="ic-grid" role="list">
          <li v-for="b in insignias" :key="b.pdf" class="ic-badge">
            <div class="ic-badge__media">
              <img :src="b.img" :alt="b.nombre" width="720" height="492" loading="lazy" />
            </div>
            <div class="ic-badge__body">
              <p class="ic-badge__date">{{ fechaLarga(b.fecha) }}</p>
              <h3 class="ic-badge__name">
                <a :href="b.pdf" target="_blank" rel="noopener noreferrer">
                  {{ b.nombre }}<span class="sr-only"> ({{ ui('verPDF') }})</span>
                </a>
              </h3>
              <p class="ic-badge__text">{{ t(b.descripcion) }}</p>
              <div class="ic-badge__foot">
                <span class="ic-badge__pdf" aria-hidden="true">{{ ui('verPDF') }} ↗</span>
                <a v-if="b.url" :href="b.url" class="ic-badge__verify" target="_blank" rel="noopener noreferrer">
                  {{ ui('verificar') }}<span class="sr-only">{{ ui('verificarSr', { nombre: b.nombre }) }}</span>
                </a>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </dialog>
  </div>
</template>

<script>
import { insigniasClaude } from '~/data/certificaciones.js'

const MESES = {
  es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
}

export default {
  name: 'InsigniasClaude',
  setup() {
    const { idioma, t, ui } = useIdioma()
    return { idioma, t, ui }
  },
  data: () => ({ insignias: insigniasClaude }),
  beforeUnmount() {
    document.documentElement.classList.remove('ic-abierto')
  },
  methods: {
    abrir() {
      const d = this.$refs.dialog
      if (!d || d.open) return
      d.showModal()
      document.documentElement.classList.add('ic-abierto')
    },
    cerrar() {
      this.$refs.dialog?.close()
    },
    alCerrar() {
      document.documentElement.classList.remove('ic-abierto')
    },
    // Cierra al pulsar fuera del panel (en el fondo oscuro).
    clickFuera(e) {
      if (e.target === this.$refs.dialog) this.cerrar()
    },
    fechaLarga(f) {
      const [a, m, d] = String(f).split('-').map(Number)
      return this.idioma === 'en' ? `${MESES.en[m - 1]} ${d}, ${a}` : `${d} de ${MESES.es[m - 1]} de ${a}`
    },
  },
}
</script>

<style>
/* Colores de la ventana (sin "scoped" para que el tema oscuro se aplique bien). */
/* Paleta inspirada en Claude: crema cálido, terracota y verde salvia. */
.ic-card,
.ic-dialog {
  --cl-paper: #faf9f5;
  --cl-cream: #f0eee6;
  --cl-ink: #141413;
  --cl-muted: #5e5d59;
  --cl-line: #e3dacc;
  --cl-clay: #d97757;
  --cl-clay-dark: #b85c3c;
  --cl-sage: #629987;
  --cl-serif: 'Iowan Old Style', 'Palatino Linotype', Palatino, Georgia, 'Times New Roman', serif;
}
:root[data-theme='dark'] .ic-card,
:root[data-theme='dark'] .ic-dialog {
  --cl-paper: #262624;
  --cl-cream: #30302e;
  --cl-ink: #faf9f5;
  --cl-muted: #b7b5a9;
  --cl-line: #45443f;
  --cl-clay: #e08a6b;
  --cl-clay-dark: #eb9c7f;
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme='light']) .ic-card,
  :root:not([data-theme='light']) .ic-dialog {
    --cl-paper: #262624;
    --cl-cream: #30302e;
    --cl-ink: #faf9f5;
    --cl-muted: #b7b5a9;
    --cl-line: #45443f;
    --cl-clay: #e08a6b;
    --cl-clay-dark: #eb9c7f;
  }
}

</style>

<style scoped>
.ic-spark {
  display: inline-grid;
  place-items: center;
  width: 1.1em;
  height: 1.1em;
  color: var(--cl-clay);
}
.ic-spark svg {
  width: 100%;
  height: 100%;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.6;
  stroke-linecap: round;
}

/* ── Tarjeta en la sección de certificaciones ── */
.ic-card {
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
  height: 100%;
}
.ic-card__top {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 1rem;
  font-size: var(--step--1);
}
.ic-card__issuer {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-weight: 600;
  color: var(--muted);
}
.ic-card__count {
  white-space: nowrap;
  font-weight: 600;
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  background: color-mix(in srgb, var(--cl-clay) 16%, transparent);
  color: var(--cl-clay-dark);
}
.ic-card__title {
  font-family: var(--font-display);
  font-size: var(--step-2);
  font-weight: 650;
  line-height: 1.15;
  letter-spacing: -0.02em;
}

/* Abanico de insignias */
.ic-stack {
  position: relative;
  display: block;
  height: 6.5rem;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
}
.ic-stack img {
  position: absolute;
  top: 0;
  left: calc(var(--i) * 15%);
  width: 40%;
  height: auto;
  aspect-ratio: 720 / 492;
  object-fit: cover;
  border-radius: 8px;
  box-shadow: 0 6px 18px rgb(20 20 19 / 0.18);
  transform: rotate(calc((var(--i) - 2) * 3deg));
  transition: transform 0.35s cubic-bezier(0.2, 0.7, 0.1, 1);
}
.ic-stack:hover img,
.ic-stack:focus-visible img {
  transform: rotate(calc((var(--i) - 2) * 4.5deg)) translateY(-6px);
}

.ic-card__foot { margin-top: auto; display: flex; justify-content: flex-end; padding-top: 0.25rem; }
.ic-open {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2.5rem;
  padding: 0 1.1rem;
  border: 0;
  border-radius: 999px;
  background: var(--cl-clay);
  color: #fff;
  font: 600 0.9375rem / 1 var(--font-body);
  cursor: pointer;
  transition: background-color 0.2s, transform 0.2s;
}
.ic-open:hover { background: var(--cl-clay-dark); }
.ic-open span { transition: transform 0.2s; }
.ic-open:hover span { transform: translateX(3px); }

/* ── Ventana ── */
.ic-dialog {
  width: min(66rem, calc(100% - 2rem));
  max-height: calc(100dvh - 2rem);
  margin: auto;
  padding: 0;
  border: 0;
  border-radius: 20px;
  background: var(--cl-paper);
  color: var(--cl-ink);
  box-shadow: 0 30px 80px rgb(20 20 19 / 0.35);
  overflow: auto;
  overscroll-behavior: contain;
}
.ic-dialog::backdrop {
  background: rgb(20 20 19 / 0.55);
  backdrop-filter: blur(4px);
}
.ic-dialog[open] { animation: ic-entrar 0.35s cubic-bezier(0.2, 0.7, 0.1, 1); }
.ic-dialog[open]::backdrop { animation: ic-fundido 0.35s ease; }
@keyframes ic-entrar {
  from { opacity: 0; transform: translateY(16px) scale(0.98); }
  to { opacity: 1; transform: none; }
}
@keyframes ic-fundido { from { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ic-dialog[open], .ic-dialog[open]::backdrop { animation: none; }
}

.ic-panel {
  padding: clamp(1.25rem, 0.75rem + 2.5vw, 2.75rem);
  background:
    radial-gradient(60rem 18rem at 100% 0%, color-mix(in srgb, var(--cl-clay) 12%, transparent), transparent 70%),
    var(--cl-paper);
}

.ic-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1.5rem;
  padding-bottom: 1.5rem;
  margin-bottom: 1.75rem;
  border-bottom: 1px solid var(--cl-line);
}
.ic-head__brand {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--cl-clay-dark);
}
.ic-head__title {
  font-family: var(--cl-serif);
  font-size: clamp(1.9rem, 1.2rem + 2.6vw, 3rem);
  font-weight: 500;
  line-height: 1.05;
  letter-spacing: -0.01em;
  margin-top: 0.6rem;
}
.ic-head__lead {
  margin-top: 0.75rem;
  max-width: 38rem;
  color: var(--cl-muted);
  font-size: 1.0625rem;
}
.ic-close {
  flex: none;
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 999px;
  border: 1px solid var(--cl-line);
  background: var(--cl-paper);
  color: var(--cl-ink);
  cursor: pointer;
  transition: border-color 0.2s, background-color 0.2s;
}
.ic-close:hover { border-color: var(--cl-ink); }
.ic-close svg { width: 1.15rem; height: 1.15rem; }

.ic-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 17.5rem), 1fr));
  gap: 1.125rem;
  list-style: none;
  padding: 0;
  margin: 0;
}
.ic-badge {
  position: relative;
  display: flex;
  flex-direction: column;
  border: 1px solid var(--cl-line);
  border-radius: 14px;
  background: var(--cl-cream);
  overflow: hidden;
  transition: transform 0.25s cubic-bezier(0.2, 0.7, 0.1, 1), box-shadow 0.25s, border-color 0.25s;
}
.ic-badge:hover {
  transform: translateY(-3px);
  border-color: var(--cl-clay);
  box-shadow: 0 14px 30px rgb(20 20 19 / 0.12);
}
.ic-badge:focus-within { border-color: var(--cl-clay); }
.ic-badge__media { aspect-ratio: 720 / 492; overflow: hidden; }
.ic-badge__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s cubic-bezier(0.2, 0.7, 0.1, 1);
}
.ic-badge:hover .ic-badge__media img { transform: scale(1.04); }
.ic-badge__body { display: flex; flex-direction: column; gap: 0.45rem; padding: 1rem 1.125rem 1.125rem; flex: 1; }
.ic-badge__date {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--cl-muted);
}
.ic-badge__name {
  font-family: var(--cl-serif);
  font-size: 1.3rem;
  font-weight: 500;
  line-height: 1.2;
}
.ic-badge__name a { color: inherit; text-decoration: none; }
/* Toda la tarjeta abre el PDF */
.ic-badge__name a::after { content: ''; position: absolute; inset: 0; z-index: 1; }
.ic-badge__name a:focus-visible { outline: none; }
.ic-badge__name a:focus-visible::after { outline: 2px solid var(--cl-clay); outline-offset: -2px; border-radius: 14px; }
.ic-badge__text { color: var(--cl-muted); font-size: 0.9375rem; line-height: 1.5; }
.ic-badge__foot {
  margin-top: auto;
  padding-top: 0.6rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  font-size: 0.875rem;
  font-weight: 600;
}
.ic-badge__pdf { color: var(--cl-clay-dark); }
.ic-badge__verify {
  position: relative;
  z-index: 2;
  color: var(--cl-muted);
  text-underline-offset: 0.2em;
}
.ic-badge__verify:hover { color: var(--cl-ink); }

@media (max-width: 560px) {
  .ic-dialog { width: 100%; max-width: none; max-height: none; height: 100dvh; margin: 0; border-radius: 0; }
  .ic-head { gap: 1rem; }
}
</style>
