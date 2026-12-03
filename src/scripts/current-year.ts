// The footer year is rendered at build time; refresh it in the browser so it stays current
// between deploys (the built-in value remains as the no-JavaScript fallback).

export function initCurrentYear(): void {
  const year = String(new Date().getFullYear());
  document.querySelectorAll('[data-current-year]').forEach((element) => {
    element.textContent = year;
  });
}
