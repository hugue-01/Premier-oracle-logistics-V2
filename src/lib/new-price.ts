/** On the price page itself a normal link changes nothing, so the visitor starts a fresh price instead. */
export function startNewPrice(e: { preventDefault: () => void }, pathname: string) {
  if (pathname !== "/quote") return;
  e.preventDefault();
  window.location.assign("/quote");
}
