<script setup lang="ts">
import { site } from "#shared/site.config";
import { projectCategories } from "#shared/projects";

const { data: projects } = await useAsyncData("all-projects", () =>
  queryCollection("projects")
    .where("draft", "=", false)
    .order("title", "ASC")
    .all(),
);

const groups = computed(() =>
  projectCategories
    .map((category) => ({
      ...category,
      projects: (projects.value ?? []).filter(
        (project) => project.category === category.slug,
      ),
    }))
    .filter((group) => group.projects.length > 0),
);

useHead(
  pageSeo({
    title: "Projects",
    description: `Software projects by ${site.name} — full-stack applications and developer tools, grouped by category.`,
    path: "/projects",
  }),
);
</script>

<template>
  <div class="projects-page">
    <h1>Projects</h1>
    <p class="lede">
      Full-stack applications and developer tools I have built, grouped by
      category.
    </p>

    <section
      v-for="group in groups"
      :key="group.slug"
      :aria-labelledby="`${group.slug}-title`"
    >
      <h2 :id="`${group.slug}-title`">
        <NuxtLink :to="`/projects/${group.slug}`">{{ group.name }}</NuxtLink>
      </h2>
      <p>{{ group.intro }}</p>
      <div class="project-grid">
        <ProjectCard
          v-for="project in group.projects"
          :key="project.path"
          :project="project"
        />
      </div>
    </section>
  </div>
</template>
