export function getPortfolioUrl() {
  return new URL(import.meta.env.BASE_URL, window.location.origin).href;
}

export function getResumeUrl() {
  const url = new URL(import.meta.env.BASE_URL, window.location.origin);
  url.searchParams.set("page", "resume");
  return url.href;
}
