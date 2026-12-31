export const SITE_URL = "https://campos20.github.io/mega-sena-gerador/";

// Every page here gets its own HTML file and an entry in the sitemap.
// Paths are relative to SITE_URL.
export const PAGES = [
  {
    path: "",
    title: "Gerador de Jogos da Mega-Sena para Bolão e Vaquinha",
    description:
      "Gere jogos da Mega-Sena grátis para o seu bolão: digite o valor da vaquinha e receba apostas de 6 a 15 números, sem repetir combinações.",
  },
  {
    path: "about/",
    title: "Sobre o Gerador de Jogos da Mega-Sena",
    description:
      "Conheça o gerador de jogos da Mega-Sena para bolões: gratuito, open-source e feito para aproveitar melhor o valor da vaquinha.",
  },
];

export const findPage = (pathname) => {
  const path = pathname.replace(/^\/+|\/+$/g, "");
  return PAGES.find((page) => page.path.replace(/\/$/, "") === path);
};
