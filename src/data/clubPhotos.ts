import { getAssetPath } from '../utils/assets';

function photo(file: string, alt: string, width: number, height: number) {
  return { src: getAssetPath(`images/photos/${file}.webp`), alt, width, height };
}

export const clubPhotos = {
  seniorsR3: photo('match-seniors-r3', 'Les deux équipes alignées sur le parquet avant le match seniors R3', 1360, 765),
  seniorsD1: photo('match-seniors-d1', 'Les joueurs disputent le ballon sur le parquet pendant le match seniors D1', 720, 960),
  u11: photo('match-u11', 'Les U11 et leurs encadrants posent devant le but après leur rencontre', 1050, 591),
  u8: photo('entrainement-u8', 'Deux joueurs U8 se disputent le ballon pendant un entraînement', 583, 960),
  u10: photo('entrainement-u10', 'Deux joueurs U10 se disputent le ballon sur le terrain d’entraînement', 540, 960),
  initiation: photo('initiation-futsal', 'Des enfants jouent au futsal au gymnase pendant une séance d’initiation', 1050, 788),
};
