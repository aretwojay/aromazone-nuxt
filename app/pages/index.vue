<script setup lang="ts">
import type { Character, JikanResponse } from "@tutkli/jikan-ts";

const { data: animeCharacter, refresh } = useAsyncData(
  "random-anime-character",
  (_nuxtApp, { signal }) =>
    $fetch<{ body: JikanResponse<Character> }>("/api/getRandomAnimeCharacter", {
      signal,
    }),
  { immediate: false }
);

const isRolling = useState<boolean>("isRolling", () => false);
const showCard = useState<boolean>("showCard", () => false);

const rollAnime = async () => {
  isRolling.value = true;
  showCard.value = false;

  await refresh();

  setTimeout(() => {
    isRolling.value = false;
    showCard.value = true;
  }, 1500);
};
</script>

<template>
  <div class="min-h-screen flex items-center justify-center p-4">
    <div class="max-w-4xl w-full">
      <!-- Header -->
      <div class="text-center mb-8">
        <h1 class="text-5xl font-bold mb-4 animate-pulse">🎴 Anime Gacha</h1>
        <p class="text-lg">Roll for your favorite anime characters!</p>
      </div>

      <!-- Main Card Area -->
      <div class="relative">
        <!-- Roll Button -->
        <div class="text-center mb-8">
          <UButton
            size="xl"
            variant="solid"
            :disabled="isRolling"
            :loading="isRolling"
            class="px-8 py-4 text-xl rounded-full shadow-2xl transform transition-all duration-300 hover:scale-110"
            @click="rollAnime"
          >
            <template #leading>
              <span class="text-2xl">{{ isRolling ? "🎰" : "🎲" }}</span>
            </template>
            {{ isRolling ? "Rolling..." : "Roll ($wa)" }}
          </UButton>
        </div>

        <!-- Rolling Animation -->
        <div v-if="isRolling" class="flex justify-center items-center h-96">
          <div class="text-center">
            <div class="text-6xl animate-bounce mb-4">🎴</div>
            <p class="text-2xl font-bold animate-pulse">Rolling...</p>
          </div>
        </div>

        <!-- Character Card -->
        <AnimeCharacterCard
          v-if="showCard && animeCharacter"
          :anime-character="animeCharacter?.body.data"
          :roll-anime="rollAnime"
        />

        <!-- Initial State -->
        <div v-if="!showCard && !isRolling" class="text-center py-20">
          <div class="text-8xl mb-4">🎴</div>
          <p class="text-xl">Click the button to start rolling!</p>
        </div>
      </div>

      <!-- Footer Stats -->
      <UCard class="mt-8">
        <div class="text-center text-sm">
          💎 Rolls remaining: <span class="font-bold">∞</span> • 🎯 Next roll:
          <span class="font-bold">Ready!</span>
        </div>
      </UCard>
    </div>
  </div>
</template>

<style scoped>
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
