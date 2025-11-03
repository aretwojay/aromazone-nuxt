import type { Character } from "@tutkli/jikan-ts";

export const useRolls = () => useState<number>("rolls", () => MAX_ROLLS);

export const useIsRolling = () => useState<boolean>("isRolling", () => false);

export const useDateFirstRoll = () =>
  useState<Date | null>("dateFirstRoll", () => null);

export const useRelativeTimeForNextRoll = () =>
  useState<string>("relativeTimeForNextRoll", () => "");

export const useShowCard = () => useState<boolean>("showCard", () => false);

export const useClaimedCharacters = () =>
  useState<Character[]>("claimedCharacters", () => {
    if (import.meta.client) {
      const saved = localStorage.getItem("claimedCharacters");
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });
