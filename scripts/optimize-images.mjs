// One-off: converts raw screenshots collected from the GitHub repos into WebP under src/assets/projects.
// Usage: node scripts/optimize-images.mjs <raw-dir>
import sharp from 'sharp';
const [raw] = process.argv.slice(2);
const jobs = [
  ['quiz_home.png', 'quiz-arena.webp', 1800],
  ['nexora.png', 'nexora.webp', 1600],
  ['djassa.png', 'djassa.webp', 1600],
  ['dep_accueil_sombre.png', 'depenses-accueil.webp', 720],
  ['dep_statistiques_sombre.png', 'depenses-stats.webp', 720],
  ['dep_ajout_sombre.png', 'depenses-ajout.webp', 720],
  ['weather_home_dark.jpeg', 'meteo-sombre.webp', 720],
  ['weather_home_light.jpeg', 'meteo-clair.webp', 720],
  ['weather_map.jpeg', 'meteo-carte.webp', 720],
];
for (const [src, out, w] of jobs) {
  const i = await sharp(`${raw}/${src}`).resize({ width: w, withoutEnlargement: true }).webp({ quality: 78 }).toFile(`src/assets/projects/${out}`);
  console.log(out, i.width, i.height, i.size);
}
