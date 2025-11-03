<script setup lang="ts">
import type { Character } from "@tutkli/jikan-ts";

defineProps<{
  animeCharacter: Character;
  isClaimed?: boolean;
  rollCharacter?: () => Promise<void>;
  canRollCharacter?: boolean;
  claimCharacter?: () => void;
}>();

const isExpanded = ref(false);
</script>

<template>
  <Transition
    enter-active-class="transition-all duration-500 ease-out"
    enter-from-class="opacity-0 scale-75 rotate-12"
    enter-to-class="opacity-100 scale-100 rotate-0"
  >
    <UCard class="overflow-hidden rounded-3xl shadow-2xl">
      <!-- Character Image -->
      <template #header>
        <div class="relative h-96 overflow-hidden -m-6 mb-0">
          <NuxtImg
            v-if="animeCharacter.images?.jpg?.image_url"
            :src="animeCharacter.images.jpg.image_url"
            :alt="animeCharacter.name"
            class="w-full h-full object-contain"
            loading="lazy"
          />

          <!-- Rank Badge -->
          <UBadge class="absolute top-4 right-4" variant="solid" size="lg">
            <template #leading>
              <span class="text-lg">❤️</span>
            </template>
            {{ animeCharacter.favorites?.toLocaleString() || "0" }}
          </UBadge>

          <!-- Claimed Badge -->
          <UBadge
            v-if="isClaimed"
            class="absolute top-4 left-4"
            variant="solid"
            size="lg"
          >
            <template #leading>
              <span class="text-lg">✨</span>
            </template>
            Claimed
          </UBadge>
        </div>
      </template>

      <!-- Character Info -->
      <div class="space-y-4">
        <h2 class="text-3xl font-bold">
          {{ animeCharacter.name }}
        </h2>

        <div class="flex flex-wrap gap-2">
          <UBadge v-if="animeCharacter.name_kanji" variant="solid">
            {{ animeCharacter.name_kanji }}
          </UBadge>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div v-if="animeCharacter.nicknames?.length">
            <span class="font-semibold">Nicknames:</span>
            <span class="ml-2">{{ animeCharacter.nicknames.join(", ") }}</span>
          </div>
        </div>

        <div>
          <p
            class="text-sm whitespace-break-spaces transition-all duration-300"
            :class="{ 'line-clamp-3': !isExpanded }"
          >
            {{ animeCharacter.about }}
          </p>
          <UButton
            v-if="animeCharacter.about && animeCharacter.about.length > 150"
            class="text-sm font-semibold hover:underline mt-2 cursor-pointer"
            @click="isExpanded = !isExpanded"
          >
            {{ isExpanded ? "See less" : "See more" }}
          </UButton>
        </div>

        <!-- Action Buttons -->
        <div v-if="rollCharacter || claimCharacter" class="flex gap-3 pt-4">
          <UButton
            v-if="claimCharacter"
            variant="solid"
            size="lg"
            block
            icon="i-heroicons-heart"
            :disabled="isClaimed"
            @click="claimCharacter"
          >
            {{ isClaimed ? "Already Claimed" : "Claim" }}
          </UButton>
          <UButton
            v-if="rollCharacter"
            variant="solid"
            size="lg"
            block
            icon="i-heroicons-arrow-path"
            @click="rollCharacter"
          >
            Roll Again
          </UButton>
        </div>
      </div>
    </UCard>
  </Transition>
</template>
