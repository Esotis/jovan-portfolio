// Intro (loader): 1,8 dtk pada kunjungan pertama; dilewati pada kunjungan ulang dalam sesi, mode hemat, atau reduced motion.
// Penentuan "skip" dilakukan oleh skrip di <head> (layout.tsx) sebelum paint -> atribut data-skip pada <html>.
export const INTRO_MS = 1800;
export const skipIntro = () => typeof document !== "undefined" && !!document.documentElement.dataset.skip;
export const introDelay = (extra = 0) => (skipIntro() ? 0 : INTRO_MS / 1000) + extra;
