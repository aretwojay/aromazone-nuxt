<script setup lang="ts">
const claimedCharacters = useClaimedCharacters();

const removeCharacter = (malId: number) => {
  claimedCharacters.value = claimedCharacters.value.filter(
    (c) => c.mal_id !== malId
  );
};
</script>

<template>
  <UContainer class="py-6">
    <!-- Header -->
    <div class="flex items-center justify-between py-6">
      <div>
        <h2 class="text-3xl font-bold">My Collection</h2>
        <p class="text-sm mt-1">
          {{ claimedCharacters.length }} character{{
            claimedCharacters.length !== 1 ? "s" : ""
          }}
          claimed
        </p>
      </div>
    </div>

    <!-- Empty State -->
    <div
      v-if="claimedCharacters.length === 0"
      class="text-center py-20 space-y-4"
    >
      <div class="text-8xl">🎴</div>
      <div>
        <p class="text-xl font-semibold">No characters claimed yet</p>
        <p class="text-sm mt-2">Start rolling to build your collection!</p>
      </div>
    </div>

    <!-- Characters Grid -->
    <div v-else class="grid md:grid-cols-3 gap-4">
      <AnimeCharacterCard
        v-for="character in claimedCharacters"
        :key="character.mal_id"
        :anime-character="character"
        :is-claimed="true"
        :can-roll-character="false"
        @remove-character="removeCharacter(character.mal_id)"
      />
    </div>
  </UContainer>
</template>
