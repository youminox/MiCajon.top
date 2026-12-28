export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/micajon-chat";

export const OPEN_CHAT_EVENT = "micajon-open-chat";

export function openMiCajonChat(prompt?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(OPEN_CHAT_EVENT, { detail: { prompt } }));
}

export function scrollToRecommender() {
  if (typeof window === "undefined") return;
  const el = document.getElementById("recomendador");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.location.href = "/recomendador/";
  }
}
