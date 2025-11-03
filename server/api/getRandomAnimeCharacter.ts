import animeClient from "~/lib/animeClient";

export default defineEventHandler(async () => {
  const body = await animeClient.random.getRandomCharacters();
  return { body };
});
