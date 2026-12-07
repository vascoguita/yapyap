<script setup lang="ts">
/**
 * The guides' home page (#783): every guide as a card, grouped as the
 * sidebar groups them, so people find a feature by what they want to do.
 */
import { GUIDE_GROUPS } from '../../guides.ts';

const slug = (title: string): string => title.toLowerCase().replaceAll(' ', '-');
</script>

<template>
  <div class="guide-cards">
    <section v-for="group in GUIDE_GROUPS" :key="group.title">
      <h2 :id="slug(group.title)">{{ group.title }}</h2>
      <ul>
        <li v-for="card in group.guides" :key="card.link">
          <a :href="card.link">
            <strong>{{ card.title }}</strong>
            <span>{{ card.text }}</span>
          </a>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.guide-cards h2 {
  margin-top: 40px;
  border-top: none;
  padding-top: 0;
}

.guide-cards ul {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 12px;
  margin: 16px 0 0;
  padding: 0;
  list-style: none;
}

.guide-cards li {
  margin: 0;
}

.guide-cards a {
  display: flex;
  flex-direction: column;
  gap: 6px;
  height: 100%;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  padding: 16px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  text-decoration: none;
  transition: border-color 0.2s;
}

.guide-cards a:hover,
.guide-cards a:focus-visible {
  border-color: var(--vp-c-brand-1);
}

.guide-cards strong {
  color: var(--vp-c-text-1);
  font-size: 16px;
}

.guide-cards span {
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.5;
}

@media (prefers-reduced-motion: reduce) {
  .guide-cards a {
    transition: none;
  }
}
</style>
