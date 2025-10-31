import animeClient from "~/lib/animeClient";

export default defineEventHandler(async () => {
  const body = await animeClient.random.getRandomAnime();
  return { body };
});
