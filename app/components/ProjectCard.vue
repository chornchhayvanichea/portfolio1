<script setup lang="ts">
defineProps<{
  project: {
    path: string;
    title: string;
    description: string;
    stack: string[];
    role?: string;
    repo?: string;
    demo?: string;
  };
}>();
</script>

<template>
  <article class="card project-card">
    <h3 class="project-card__title">
      <NuxtLink :to="project.path">{{ project.title }}</NuxtLink>
    </h3>
    <p v-if="project.role" class="project-card__role">{{ project.role }}</p>
    <ul
      v-if="project.stack.length"
      class="tag-list"
      aria-label="Technologies used"
    >
      <li v-for="tech in project.stack" :key="tech" class="tag">{{ tech }}</li>
    </ul>
    <div v-if="project.repo || project.demo" class="project-card__links">
      <a
        v-if="project.repo"
        :href="project.repo"
        target="_blank"
        rel="noopener noreferrer"
        >Repository</a
      >
      <a
        v-if="project.demo"
        :href="project.demo"
        class="button"
        target="_blank"
        rel="noopener noreferrer"
        >Live demo</a
      >
    </div>
    <NuxtLink :to="project.path" class="project-card__cta"
      >Read Case Study <span aria-hidden="true">→</span></NuxtLink
    >
  </article>
</template>
