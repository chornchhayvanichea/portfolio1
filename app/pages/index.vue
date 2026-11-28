<script setup lang="ts">
import { site } from "#shared/site.config";

const { data: projects } = await useAsyncData("home-projects", () =>
  queryCollection("projects").order("featured", "ASC").all(),
);

const stackGroups = [
  {
    name: "Backend & DB",
    tone: "backend",
    items: ["Go", "Chi", "REST APIs", "PostgreSQL", "SQL", "Laravel"],
  },
  {
    name: "Frontend",
    tone: "frontend",
    items: ["TypeScript", "JavaScript", "Vue 3", "Nuxt 4"],
  },
  {
    name: "DevOps & Tools",
    tone: "devops",
    items: ["Docker", "Docker Compose", "Git", "Linux"],
  },
];

useHead({
  ...pageSeo({
    title: `${site.name} — ${site.jobTitle}`,
    description: `Portfolio of ${site.name} — junior full-stack software developer in Cambodia, focused on Go, Vue 3, Nuxt 4, and PostgreSQL. Open to remote work.`,
    path: "/",
    ogType: "website",
    suffix: false,
  }),
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify(personJsonLd()),
    },
  ],
});
</script>

<template>
  <div class="home">
    <section class="hero" aria-labelledby="home-title">
      <p class="status-pill">Available for roles / remote</p>
      <h1 id="home-title">{{ site.name }}</h1>
      <p class="hero__subtitle">{{ site.jobTitle }}</p>
      <p class="hero__lede">
        I build web applications end to end — PostgreSQL schemas, Go APIs, and
        Vue 3 frontends — and I document how each piece works, not just what it
        does.
      </p>
      <p class="hero__location">{{ site.location }}</p>
      <div class="cta-row">
        <a class="button" :href="`mailto:${site.email}`">Email me</a>
        <a
          class="button button--ghost"
          :href="site.github"
          target="_blank"
          rel="noopener noreferrer"
          >GitHub</a
        >
      </div>
    </section>

    <section id="projects" aria-labelledby="projects-title">
      <h2 id="projects-title">Featured projects</h2>
      <div v-if="projects?.length" class="project-grid">
        <ProjectCard
          v-for="project in projects"
          :key="project.path"
          :path="project.path"
          :title="project.title"
          :description="project.description"
          :stack="project.stack"
          :role="project.role"
          :repo="project.repo"
          :demo="project.demo"
        />
      </div>
    </section>

    <section class="stack" aria-labelledby="stack-title">
      <h2 id="stack-title">Tech stack</h2>
      <div class="stack-groups">
        <div v-for="group in stackGroups" :key="group.name" class="stack-group">
          <h3>{{ group.name }}</h3>
          <ul class="tag-list" :aria-label="group.name">
            <li
              v-for="tech in group.items"
              :key="tech"
              class="tag"
              :class="`tag--${group.tone}`"
            >
              {{ tech }}
            </li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>
