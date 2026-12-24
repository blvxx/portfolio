/**
 * Canonical URLs for optimized portfolio imagery.
 * Vite copies public/ into dist/; BASE_URL keeps these paths valid under /portfolio/.
 */
const publicImage = (path: string): string => `${import.meta.env.BASE_URL}${path}`;

export const portfolioImages = {
  hero: publicImage('images/hero/hero.webp'),
  pit: publicImage('images/hero/pit.webp'),
  caseStudies: {
    fluxus: publicImage('images/case-studies/bay-fluxus.webp'),
    hookstorm: publicImage('images/case-studies/bay-hookstorm.webp'),
    qa: publicImage('images/case-studies/bay-qa.webp'),
    rxb: publicImage('images/case-studies/bay-rxb.webp'),
  },
  services: {
    api: publicImage('images/services/service-api.webp'),
    data: publicImage('images/services/service-data.webp'),
    qa: publicImage('images/services/service-qa.webp'),
    support: publicImage('images/services/service-support.webp'),
  },
  caseStudyEvidence: {
    hookstormReport: publicImage('images/case-studies/evidence/hookstorm-cli-report.webp'),
    fluxusPlaywrightReport: publicImage('images/case-studies/evidence/fluxus-playwright-report.webp'),
    rxbUploadUi: publicImage('images/case-studies/evidence/rxb-upload-ui.webp'),
    qaPaymentUi: publicImage('images/case-studies/evidence/qa-payment-ui.webp'),
  },
} as const;
