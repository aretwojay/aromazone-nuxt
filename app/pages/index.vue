<script setup lang="ts">
const data = await $fetch("/api/getRandomAnime");

console.log(data);
</script>

<template>
  <div>
    <span> 4</span>
  </div>
</template>
