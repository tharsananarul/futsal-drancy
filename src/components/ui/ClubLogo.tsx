import { getAssetPath } from '../../utils/assets';

const logos: Record<string, string> = {
  'DRANCY FUTSAL': 'assets/logos/drancy-futsal.png',
  'JS DRANCY': 'assets/logos/clubs/js-drancy.png',
  'SPORT ETHIQUE LIVRY': 'assets/logos/clubs/sport-ethique-livry.png',
  'PIERREFITTE FC': 'assets/logos/clubs/pierrefitte-fc.png',
  'ARTISTES FUTSAL': 'assets/logos/clubs/artistes-futsal.png',
};

const aliases: Record<string, string> = {
  'FUTSAL DRANCY': 'DRANCY FUTSAL',
  'JEUNESSE SPORTIVE DRANCY': 'JS DRANCY',
  'JEUNESSE SPORTIVE DE DRANCY': 'JS DRANCY',
  'SPORT ETHIQUE': 'SPORT ETHIQUE LIVRY',
  'PIERREFITTE FOOTBALL CLUB': 'PIERREFITTE FC',
  'LES ARTISTES FUTSAL': 'ARTISTES FUTSAL',
};

export function ClubLogo({ name, className = 'w-8 h-8' }: { name: string; className?: string }) {
  const key = name.normalize('NFD').replace(/\p{Diacritic}/gu, '').toUpperCase()
    .replace(/[.'’]/g, '').replace(/[^A-Z0-9]+/g, ' ').trim().replace(/ [1-9]$/, '');
  const logo = logos[aliases[key] ?? key];

  if (!logo) return null;

  return <img src={getAssetPath(logo)} alt={`Écusson de ${name}`} className={`${className} object-contain`} loading="lazy" />;
}
