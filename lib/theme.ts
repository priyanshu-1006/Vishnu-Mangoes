export const themeKey = "vishnu-mangoes.theme";

const heroSources = {
  dark: [
    "/images/hero/evening-mangoes-352.webp",
    "/images/hero/evening-mangoes-640.webp",
    "/images/hero/evening-mangoes.webp",
  ],
  light: [
    "/images/hero/sunlit-sliced-mangoes-540.webp",
    "/images/hero/sunlit-sliced-mangoes-780.webp",
    "/images/hero/sunlit-sliced-mangoes.webp",
  ],
};

export const themeBootScript = `(() => {
  let theme = "dark";
  try {
    if (localStorage.getItem(${JSON.stringify(themeKey)}) === "light") theme = "light";
  } catch {}
  document.documentElement.dataset.theme = theme;
  if (location.pathname !== "/") return;
  const sources = ${JSON.stringify(heroSources)};
  const size = matchMedia("(width < 480px)").matches ? 0 : matchMedia("(width < 1024px)").matches ? 1 : 2;
  const images = [sources[theme][size]];
  if (theme === "dark" && matchMedia("(width < 768px)").matches) {
    images.unshift("/images/hero/evening-backdrop-640.webp");
  }
  for (const image of images) {
    const preload = document.createElement("link");
    preload.rel = "preload";
    preload.as = "image";
    preload.fetchPriority = "high";
    preload.href = image;
    document.head.append(preload);
  }
})();`;
