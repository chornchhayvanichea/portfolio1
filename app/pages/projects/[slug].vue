<script setup lang="ts">
import { categoryName, statusLabels } from "#shared/projects";

const route = useRoute();

const { data: project } = await useAsyncData("project-" + route.path, () =>
  queryCollection("projects").path(route.path).first(),
);

if (!project.value || project.value.draft) {
  throw createError({
    statusCode: 404,
    statusMessage: "Project not found",
    fatal: true,
  });
}

useHead({
  ...pageSeo({
    title: project.value.title,
    description: project.value.description,
    path: route.path,
    ogType: "article",
  }),
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify(
        softwareJsonLd({
          name: project.value.title,
          description: project.value.description,
          programmingLanguage: project.value.languages,
          keywords: project.value.stack,
          codeRepository: project.value.repo,
        }),
      ),
    },
  ],
});
</script>

<template>
  <article class="project-page">
    <p class="eyebrow">
      <NuxtLink :to="`/projects/${project!.category}`">{{
        categoryName(project!.category)
      }}</NuxtLink>
    </p>
    <h1>{{ project!.title }}</h1>
    <p class="lede">{{ project!.description }}</p>
    <p class="project-meta">
      <span
        class="status-pill"
        :class="`status-pill--${project!.status}`"
        >{{ statusLabels[project!.status] }}</span
      >
    </p>
    <ul
      v-if="project!.stack.length"
      class="tag-list"
      aria-label="Technologies used"
    >
      <li v-for="tech in project!.stack" :key="tech" class="tag">
        {{ tech }}
      </li>
    </ul>
    <div v-if="project!.repo || project!.demo" class="cta-row">
      <a
        v-if="project!.demo"
        class="button"
        :href="project!.demo"
        target="_blank"
        rel="noopener noreferrer"
        >Live demo</a
      >
      <a
        v-if="project!.repo"
        class="button button--ghost"
        :href="project!.repo"
        target="_blank"
        rel="noopener noreferrer"
        >Repository</a
      >
    </div>
    <div v-if="project!.screenshots.length" class="project-screenshots">
      <img
        v-for="shot in project!.screenshots"
        :key="shot.src"
        :src="shot.src"
        :alt="shot.alt"
        :width="shot.width"
        :height="shot.height"
        loading="lazy"
      />
    </div>
    <ContentRenderer :value="project!" />
  </article>
</template>
