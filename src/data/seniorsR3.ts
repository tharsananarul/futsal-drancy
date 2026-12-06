export const teamSource = 'https://www.sportcorico.com/clubs/drancy-futsal/drancy-futsal-21?season=2026-2027';
export const standingsSource = 'https://www.sportcorico.com/championnat/ile-de-france-futsal-r3-5/phase-unique/poule-b';
export const snapshotDate = '6 décembre 2026';

// Relevé manuel. Les points sont ceux du classement publié, pénalités comprises.
export const standings = [
  ['Champigny CF 2', 18, 6],
  ['Artistes Futsal 2', 14, 6],
  ['Futsal Drancy 1', 10, 5],
  ['Bagnolet FC 1', 8, 6],
  ['Rosny Futsal Club 1', 7, 5],
  ['Petits Anges ES 1', 6, 6],
  ['VLG Futsal 2', 6, 6],
  ['Marcouville City CP 2', 4, 6],
  ['A. la Toile 1', 2, 6],
  ['AS Futsal Argenteuil 1', -4, 6],
] as const;

export const fixtures = [
  { title: 'Au calendrier', date: 'Samedi 12 décembre 2026', value: '19 h 30', opponent: 'Bagnolet FC 1', logo: 'bfc.webp' },
  { title: 'Résultat confirmé', date: 'Samedi 21 novembre 2026', value: '5 – 4', opponent: 'Marcouville City CP 2', logo: 'marcouville.webp' },
] as const;
