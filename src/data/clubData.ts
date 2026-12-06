import { getAssetPath } from '../utils/assets';
import recentResults from './resultats.json';
import planningData from './planning.json';

type Fixture = { team: string; opponent: string; date: string; context: string; location: string };
type Result = Fixture & { score: string; status: string };

export const CLUB_DATA = {
  name: "Futsal Drancy",
  season: "2026-2027",
  motto: "Passion, Formation et Performance",
  
  // Les derniers résultats
  recentResults: recentResults as Result[],

  // Prochains matchs
  upcomingMatches: planningData.upcomingMatches as (Fixture & { time: string })[],

  // Calendrier complet par catégories
  calendar: planningData.calendar,

  // Valeurs du club
  values: [
    {
      title: "Engagement",
      description: "Joueurs, encadrants et bénévoles participent à la vie du club."
    },
    {
      title: "Esprit d’équipe",
      description: "Les joueurs apprennent à jouer ensemble et à s’entraider."
    },
    {
      title: "Citoyenneté",
      description: "Le futsal aide les jeunes à apprendre le respect des règles et des autres."
    }
  ],

  // Partenaires
  partners: [
    { name: 'Brasserie des Quatre Routes', logo: getAssetPath('assets/logos/partenaires/brasserie-4-routes.png'), isMain: true },
    { name: 'Ville de Drancy', logo: getAssetPath('assets/logos/partenaires/ville-drancy.png'), isMain: true },
    { name: 'Fédération Française de Football', logo: getAssetPath('assets/logos/partenaires/federation-francaise.png'), isMain: true },
  ],

  // Coordonnées
  contact: {
    address: "Gymnase Joliot-Curie, 85 Rue Auguste Blanqui, 93700 Drancy",
    phone: "01 48 35 94 45",
    email: "550738@lpiff.fr",
    socials: {
      instagram: "https://www.instagram.com/futsal_drancy/",
      facebook: "https://www.facebook.com/FutsalDrancyOfficiel",
      tiktok: "https://tiktok.com/@futsaldrancy",
      highlights: "https://www.rematch.tv/club/bee4f6f9rnds72lddq40"
    }
  },

  // Les produits de la boutique
  products: [
    {
      id: 1,
      name: 'Maillot Officiel Domicile 25/26',
      price: '75€',
      category: 'Tenues',
      image: getAssetPath('images/jersey-preview.webp'),
      badge: 'Populaire'
    },
    {
      id: 2,
      name: 'Veste de Sortie Elite',
      price: '85€',
      category: 'Lifestyle',
      image: getAssetPath('images/jacket-preview.webp'),
      badge: 'Nouveau'
    },
    {
      id: 3,
      name: 'Écharpe Futsal Drancy',
      price: '15€',
      category: 'Accessoires',
      image: getAssetPath('images/scarf-preview.webp'),
      badge: null
    },
    {
      id: 4,
      name: 'Sac de Sport Club',
      price: '45€',
      category: 'Équipement',
      image: getAssetPath('images/bag-preview.webp'),
      badge: null
    }
  ],

  // Les Équipes
  teams: {
    garcons: [
      { name: 'U6', image: getAssetPath('images/1.png') },
      { name: 'U7', image: getAssetPath('images/2.png') },
      { name: 'U8', image: getAssetPath('images/3.png') },
      { name: 'U9', image: getAssetPath('images/4.png') },
      { name: 'U10', image: getAssetPath('images/5.png') },
      { name: 'U11', image: getAssetPath('images/6.png') },
      { name: 'U12', image: getAssetPath('images/7.png') },
      { name: 'U13', image: getAssetPath('images/8.png') },
      { name: 'U14', image: getAssetPath('images/9.png') },
      { name: 'U15', image: getAssetPath('images/10.png') },
      { name: 'U16', image: getAssetPath('images/1.png') },
      { name: 'U17', image: getAssetPath('images/2.png') },
      { name: 'U18', image: getAssetPath('images/3.png') },
      { name: 'Séniors A', image: getAssetPath('images/4.png') },
      { name: 'Séniors B', image: getAssetPath('images/5.png') },
    ],
    filles: [
      { name: 'U6F', image: getAssetPath('images/6.png') },
      { name: 'U7F', image: getAssetPath('images/7.png') },
      { name: 'U8F', image: getAssetPath('images/8.png') },
      { name: 'U9F', image: getAssetPath('images/9.png') },
      { name: 'U10F', image: getAssetPath('images/10.png') },
      { name: 'U11F', image: getAssetPath('images/1.png') },
      { name: 'U12F', image: getAssetPath('images/2.png') },
      { name: 'U13F', image: getAssetPath('images/3.png') },
      { name: 'U14F', image: getAssetPath('images/4.png') },
      { name: 'U15F', image: getAssetPath('images/5.png') },
      { name: 'U16F', image: getAssetPath('images/6.png') },
      { name: 'U17F', image: getAssetPath('images/7.png') },
      { name: 'U18F', image: getAssetPath('images/8.png') },
      { name: 'Séniors F', image: getAssetPath('images/9.png') },
    ]
  }
};
