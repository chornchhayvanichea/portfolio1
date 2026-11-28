<script setup lang="ts">
import { projectCategories } from "#shared/projects";

const props = defineProps<{ slug: string }>();

const category = projectCategories.find((item) => item.slug === props.slug);

if (!category) {
  throw createError({
    statusCode: 404,
    statusMessage: "Category not found",
    fatal: true,
  });
}

const { data: projects } = await useAsyncData(`category-${props.slug}`, () =>
  queryCollection("projects")
    .where("category", "=", props.slug)
    .where("draft", "=", false)
    .order("title", "ASC")
    .all(),
);

if (!projects.value?.length) {
  throw createError({
    statusCode: 404,
    statusMessage: "Category not found",
    fatal: true,
  });
}

const { name, description, intro } = category;

useHead(
  pageSeo({
    title: name,
    description,
    path: `/projects/${props.slug}`,
  }),
);
</script>

<template>
  <div class="projects-page">
    <p class="eyebrow"><NuxtLink to="/projects">All projects</NuxtLink></p>
    <h1>{{ name }}</h1>
    <p class="lede">{{ intro }}</p>
    <h2 class="visually-hidden">Projects in {{ name }}</h2>
    <div class="project-grid">
      <ProjectCard
        v-for="project in projects"
        :key="project.path"
        :project="project"
      />
    </div>
  </div>
</template>
