export const siteUrl = 'https://tharsananarul.github.io/futsal-drancy/';
export const socialImage = 'assets/social/futsal-drancy.jpg';

export const pages = {
  '/': { title: 'Futsal Drancy', description: 'Club de futsal à Drancy. Retrouvez les résultats, le calendrier des matchs, les équipes et les informations pour vous inscrire.' },
  '/histoire': { title: 'Histoire du club | Futsal Drancy', description: 'L’histoire du Futsal Drancy depuis la saison 2003–2004, ses grandes dates et ses distinctions.' },
  '/organigramme': { title: 'Organigramme | Futsal Drancy', description: 'Découvrez les dirigeants, les éducateurs et les bénévoles qui font vivre le Futsal Drancy.' },
  '/team': { title: 'Équipes | Futsal Drancy', description: 'Retrouvez les catégories, les équipes et leurs encadrants au Futsal Drancy.' },
  '/calendar': { title: 'Calendrier et résultats | Futsal Drancy', description: 'Consultez les dates, les lieux et les résultats des matchs du Futsal Drancy.' },
  '/news': { title: 'Actualités | Futsal Drancy', description: 'Les nouvelles du Futsal Drancy, les événements du club et les informations pour les licenciés.' },
  '/registration': { title: 'Inscriptions | Futsal Drancy', description: 'Retrouvez les modalités d’inscription et contactez le Futsal Drancy pour obtenir le dossier de la saison.' },
  '/boutique': { title: 'Boutique | Futsal Drancy', description: 'Découvrez les tenues et accessoires du Futsal Drancy à réserver et à retirer au gymnase Joliot-Curie.' },
  '/contact': { title: 'Contact | Futsal Drancy', description: 'Contactez le Futsal Drancy et retrouvez les coordonnées du club et du gymnase Joliot-Curie.' },
  '/confidentialite': { title: 'Politique de confidentialité | Futsal Drancy', description: 'Découvrez comment le Futsal Drancy utilise vos données et comment exercer vos droits ou modifier vos choix de cookies.' },
  '/conditions-generales': { title: 'Conditions générales | Futsal Drancy', description: 'Consultez les conditions d’utilisation du site et les modalités de réservation et de retrait à la boutique du Futsal Drancy.' },
} as const;

export type PagePath = keyof typeof pages;

export const notFound = {
  title: 'Page introuvable | Futsal Drancy',
  description: 'La page demandée est introuvable. Retrouvez le calendrier, les inscriptions et les actualités depuis l’accueil.',
};

export function getPagePath(pathname: string): PagePath | undefined {
  const cleanPath = pathname.replace(/\/+$/, '').toLowerCase() || '/';
  const path = cleanPath === '/club' ? '/histoire' : cleanPath;
  return Object.hasOwn(pages, path) ? path as PagePath : undefined;
}

export function getPageMetadata(pathname: string) {
  const path = getPagePath(pathname);
  const url = path ? new URL(path === '/' ? '' : path.slice(1) + '/', siteUrl).href : undefined;
  return { ...(path ? pages[path] : notFound), url, image: new URL(socialImage, siteUrl).href };
}
