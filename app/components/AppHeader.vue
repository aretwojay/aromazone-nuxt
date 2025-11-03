<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

const route = useRoute();

const items = computed<NavigationMenuItem[]>(() => [
  {
    label: "My Collection",
    to: "/collection",
    active: route.path.startsWith("/collection"),
  },
]);
</script>

<template>
  <UHeader>
    <template #title>
      <span class="font-bold">Mudae Nuxt</span>
    </template>

    <UNavigationMenu :items="items" />

    <template #right>
      <UColorModeButton class="cursor-pointer" />

      <UButton
        color="neutral"
        variant="ghost"
        to="https://github.com/aretwojay"
        target="_blank"
        icon="i-simple-icons-github"
        aria-label="GitHub"
      />
    </template>

    <template #body>
      <UNavigationMenu :items="items" orientation="vertical" class="-mx-2.5" />
    </template>
  </UHeader>
</template>
