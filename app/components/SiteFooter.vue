<script setup lang="ts">
import { site } from "#shared/site.config";

const year = new Date().getFullYear();
</script>

<template>
  <footer class="site-footer">
    <div class="site-footer__inner">
      <nav class="site-footer__col" aria-label="Footer">
        <h2 class="site-footer__heading">Site</h2>
        <ul>
          <li><NuxtLink to="/">Home</NuxtLink></li>
          <li><NuxtLink to="/projects">Projects</NuxtLink></li>
          <li><NuxtLink to="/about">About</NuxtLink></li>
          <li><NuxtLink to="/contact">Contact</NuxtLink></li>
        </ul>
      </nav>
      <div class="site-footer__col">
        <h2 class="site-footer__heading">Elsewhere</h2>
        <ul>
          <li>
            <a :href="site.github" target="_blank" rel="noopener noreferrer"
              >GitHub</a
            >
          </li>
          <li><a :href="`mailto:${site.email}`">Email</a></li>
          <li v-if="site.resumeUrl"><a :href="site.resumeUrl">CV</a></li>
        </ul>
      </div>
    </div>
    <p class="site-footer__meta">© {{ year }} {{ site.name }}</p>
  </footer>
</template>
