/**
 * Canonical URLs for portfolio-owned raster imagery.
 * Vite copies public/ into dist/; BASE_URL keeps these paths valid under /portfolio/.
 */
const publicImage = (path: string): string => `${import.meta.env.BASE_URL}${path}`;

export const portfolioImages = {
  hero: publicImage('images/hero/hero.png'),
  pit: publicImage('images/hero/pit.png'),
  caseStudies: {
    fluxus: publicImage('images/case-studies/bay-fluxus.png'),
    hookstorm: publicImage('images/case-studies/bay-hookstorm.png'),
    qa: publicImage('images/case-studies/bay-qa.png'),
    rxb: publicImage('images/case-studies/bay-rxb.png'),
  },
  services: {
    api: publicImage('images/services/service-api.png'),
    data: publicImage('images/services/service-data.png'),
    qa: publicImage('images/services/service-qa.png'),
    support: publicImage('images/services/service-support.png'),
  },
} as const;
