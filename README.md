# Portfolio d'Ulrich Ouattara

Site personnel : React 19, TypeScript strict, Vite 8, Tailwind CSS 4, Motion. Une page statique, et le CV en PDF (`public/CV_Ulrich_Ouattara.pdf`).

## Lancer le projet

```bash
npm install
cp .env.example .env.local   # facultatif, voir « Formulaire de contact »
npm run dev                  # http://localhost:5173
```

| Commande | Rôle |
|---|---|
| `npm run build` | Vérification TypeScript, puis build de production dans `dist/` |
| `npm run preview` | Sert le build de production |
| `npm test` | Tests de la logique du formulaire (validation, envoi, erreurs) |
| `npm run lint` | oxlint |
| `npm run check -- http://localhost:4173/ <dossier>` | Vérification dans Chrome : captures desktop, tablette et mobile, ancres, liens externes, filtres, formulaire, erreurs console |

## Formulaire de contact

Le formulaire n'apparaît que s'il peut envoyer un message. Sinon, la section Contact renvoie vers GitHub.

- `VITE_CONTACT_ENDPOINT` : URL d'un formulaire [Formspree](https://formspree.io), ou de tout service qui accepte un POST JSON `{ name, email, message }`. Les messages arrivent alors dans votre boîte mail.
- `VITE_CONTACT_EMAIL` : remplace l'adresse par défaut (`ouattaraulrich08@gmail.com`, dans `src/data/profile.ts`). Sans point d'envoi, le formulaire ouvre la messagerie du visiteur avec le message prérempli. Cette adresse s'affiche publiquement sur le site.

Validation côté navigateur, champ piège anti-robots, délai maximal de 15 s, messages d'erreur explicites (réseau, limite d'envoi, erreur serveur).

## Déployer

Le build produit un site 100 % statique, sans réécriture de routes à configurer.

- **Vercel** : importez le dépôt (le framework Vite est détecté) et ajoutez les variables `VITE_CONTACT_*` dans *Settings → Environment Variables*.
- **Netlify** : commande `npm run build`, dossier `dist`.
- **GitHub Pages** : publiez le contenu de `dist/`.

## Structure

```
index.html                   Point d'entrée (SEO, Open Graph, JSON-LD Person)
src/data/                    Toutes les informations affichées
  profile.ts                 Identité, formation, liens, navigation
  projects.ts                Les projets et ce que chacun fait réellement
  skills.ts                  Compétences, avec le projet qui prouve chacune
src/components/              Sections de la page (Nav, Hero, About, Skills, Journey, Contact, Footer)
  Island.tsx                 La pilule animée du hero, inspirée du projet Halo
  Orb.tsx                    L'orbe de Jarvis, avec ses états tirés de son README
  projects/                  Scènes des projets, démos interactives, index filtrable
  ui.tsx                     Bouton, cadres navigateur et téléphone, statut, apparition au scroll
src/lib/contact.ts           Validation et envoi du formulaire (+ contact.test.ts)
public/CV_Ulrich_Ouattara.pdf  CV ouvert par le site. Pour le mettre à jour, remplacez le fichier sans changer son nom
src/assets/projects/         Captures en WebP : écrans des dépôts et capture de la démo QuizArena
scripts/                     Optimisation des images, vérification dans le navigateur
```

Pour ajouter un projet, ajoutez une entrée dans `src/data/projects.ts` : il apparaît dans l'index, les filtres et la recherche. Le CV en PDF se met à jour à part.

## Choix de conception

- **Palette** : noir pur, blanc, gris froids. Les deux seuls accents viennent du drapeau ivoirien : l'orange `#F77F00` pour les liens et le focus clavier, le vert `#12B76A` pour le statut « En ligne ».
- **Typographie** : Instrument Sans, police variable auto-hébergée. Son axe de largeur (`wdth` 86) donne aux grands titres leur allure resserrée.
- **Mouvement** : une seule séquence au chargement (titre révélé mot à mot, pilule animée), un léger effet de parallaxe sur les captures, et des animations qui répondent aux actions du visiteur. `prefers-reduced-motion` est respecté partout.
- **Honnêteté** : aucune statistique, aucun pourcentage de compétence. Chaque compétence affiche le projet qui l'utilise, ou « Pas encore dans un projet présenté ici ».
