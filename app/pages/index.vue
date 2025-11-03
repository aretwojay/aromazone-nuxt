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

const isRolling = useIsRolling();
const dateFirstRoll = useDateFirstRoll();
const showCard = useShowCard();
const rolls = useRolls();
const relativeTimeForNextRoll = useRelativeTimeForNextRoll();
const claimedCharacters = useClaimedCharacters();

const rollAnime = async () => {
  isRolling.value = true;
  showCard.value = false;

  await refresh();

  if (rolls.value === MAX_ROLLS) {
    dateFirstRoll.value = new Date();
  }
  if (rolls.value > 0) {
    rolls.value--;
  }

  setTimeout(() => {
    isRolling.value = false;
    showCard.value = true;
  }, 1500);
};

const canReloadRolls = computed(() => {
  if (dateFirstRoll.value !== null) {
    const currentTime = new Date().getTime();
    const firstRollTime = new Date(dateFirstRoll.value).getTime();
    const hoursPassed = (currentTime - firstRollTime) / (1000 * 60 * 60);
    return hoursPassed >= 1;
  }
  return false;
});

const canRollCharacter = computed(() => {
  if (dateFirstRoll.value !== null) {
    if (!canReloadRolls.value && rolls.value === 0) {
      return false;
    }
    return true;
  }
  return rolls.value > 0;
});

const getRelativeTimeForNextRoll = (date: Date) => {
  const currentTime = new Date().getTime();
  const firstRollTime = new Date(date).getTime();
  const millisecondsPassed = currentTime - firstRollTime;
  const millisecondsInAnHour = 1000 * 60 * 60;
  const millisecondsRemaining = millisecondsInAnHour - millisecondsPassed;

  const minutes = Math.floor(
    (millisecondsRemaining % (1000 * 60 * 60)) / (1000 * 60)
  );
  const seconds = Math.floor((millisecondsRemaining % (1000 * 60)) / 1000);

  return `${minutes}m ${seconds}s`;
};

const claimCharacter = () => {
  if (animeCharacter.value?.body?.data) {
    const character = animeCharacter.value.body.data;
    // Check if character is already claimed
    const isAlreadyClaimed = claimedCharacters.value.some(
      (c) => c.mal_id === character.mal_id
    );

    if (!isAlreadyClaimed) {
      claimedCharacters.value.push(character);
    }
  }
};

const isCharacterClaimed = computed(() => {
  if (!animeCharacter.value?.body?.data) return false;
  return claimedCharacters.value.some(
    (c) => c.mal_id === animeCharacter.value!.body.data.mal_id
  );
});

// Save to localStorage when values change
if (import.meta.client) {
  watch(rolls, (newValue) => {
    localStorage.setItem("rolls", newValue.toString());
  });

  watch(dateFirstRoll, (newValue) => {
    if (newValue) {
      localStorage.setItem("dateFirstRoll", newValue.toISOString());
    } else {
      localStorage.removeItem("dateFirstRoll");
    }
  });

  watch(
    claimedCharacters,
    (newValue) => {
      localStorage.setItem("claimedCharacters", JSON.stringify(newValue));
    },
    { deep: true }
  );
}

onMounted(() => {
  setInterval(() => {
    if (dateFirstRoll.value === null) return;
    // Trigger re-computation every second
    relativeTimeForNextRoll.value = getRelativeTimeForNextRoll(
      dateFirstRoll.value
    );
  }, 1000);

  const storedRolls = localStorage.getItem("rolls");
  if (storedRolls) {
    rolls.value =
      parseInt(storedRolls) > MAX_ROLLS ? MAX_ROLLS : parseInt(storedRolls);
  }
  const storedDateFirstRoll = localStorage.getItem("dateFirstRoll");
  if (storedDateFirstRoll) {
    dateFirstRoll.value = new Date(storedDateFirstRoll);
  }

  const storedClaimedCharacters = localStorage.getItem("claimedCharacters");
  if (storedClaimedCharacters) {
    claimedCharacters.value = JSON.parse(storedClaimedCharacters);
  }
});
</script>

<template>
  <div class="min-h-screen flex items-center justify-center p-4">
    <div class="max-w-4xl w-full">
      <!-- Header -->
      <div class="text-center mb-8">
        <h1 class="text-5xl font-bold mb-4 animate-pulse">🎴 Mudae Nuxt</h1>
        <p class="text-lg">Roll for your favorite anime characters!</p>
      </div>

      <!-- Main Card Area -->
      <div class="relative">
        <!-- Roll Button -->
        <div class="text-center mb-8">
          <UButton
            size="xl"
            variant="solid"
            :disabled="isRolling || !canRollCharacter"
            :loading="isRolling"
            class="px-8 py-4 text-xl rounded-full shadow-2xl transform transition-all duration-300 hover:scale-110"
            @click="rollAnime"
          >
            <template #leading>
              <span class="text-2xl">{{ isRolling ? "🎰" : "🎲" }}</span>
            </template>
            {{
              isRolling
                ? "Rolling..."
                : canRollCharacter
                ? "Roll ($wa)"
                : "No Rolls Left"
            }}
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
          :can-roll-character="canRollCharacter"
          :anime-character="animeCharacter?.body.data"
          :is-claimed="isCharacterClaimed"
          :roll-anime="rollAnime"
          :claim-character="claimCharacter"
        />

        <!-- Initial State -->
        <div v-if="!showCard && !isRolling" class="text-center py-20">
          <div class="text-8xl mb-4">🎴</div>
          <p class="text-xl">Click the button to start rolling!</p>
        </div>
      </div>

      <!-- Footer Stats -->
      <UCard class="mt-8">
        <div class="flex items-center justify-between gap-4">
          <div class="text-center text-sm flex-1">
            💎 Rolls remaining: <span class="font-bold">{{ rolls }}</span> • 🎯
            Next roll:
            <span class="font-bold">{{
              canRollCharacter ? `Ready` : relativeTimeForNextRoll
            }}</span>
          </div>
          <div class="text-center text-sm">
            ✨ Claimed:
            <span class="font-bold">{{ claimedCharacters.length }}</span>
          </div>
        </div>
      </UCard>
    </div>
  </div>
</template>
