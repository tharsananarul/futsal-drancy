import { useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';
import { CLUB_DATA } from '../../data/clubData';
import { clubPhotos } from '../../data/clubPhotos';
import { getAssetPath } from '../../utils/assets';

const slides = [
  {
    src: getAssetPath('images/futsal-drancy-1440.webp'),
    srcSet: [840, 1440, 2400].map(w => `${getAssetPath(`images/futsal-drancy-${w}.webp`)} ${w}w`).join(', '),
    sizes: '100vw', width: 1440, height: 878,
    alt: 'Les jeunes du Futsal Drancy en jaune et leur entraîneur devant le but',
  },
  clubPhotos.seniorsR3,
  clubPhotos.initiation,
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  function change(step: number) {
    setIndex(current => (current + step + slides.length) % slides.length);
  }

  return (
    <section className="hero" aria-labelledby="club-name">
      <div className="hero-scene" aria-hidden="true">
        {slides.map((photo, i) => (
          <img key={photo.src} {...photo} alt="" className="hero-photo" data-active={i === index}
            fetchPriority={i === 0 ? 'high' : 'low'} decoding="async" />
        ))}
      </div>
      <div className="hero-identity">
        <h1 className="hero-heading" id="club-name"><span>Futsal</span> <span>Drancy</span></h1>
        <p className="hero-motto">{CLUB_DATA.motto}</p>
      </div>
      <div className="hero-rail">
        <p className="hero-season">Saison {CLUB_DATA.season.replace('-', '–')}</p>
        <a className="hero-down" href="#rencontres" aria-label="Voir les matchs et résultats"><ArrowDown /></a>
        <div className="hero-controls" role="group" aria-label="Photos du club">
          <span aria-live="polite" aria-atomic="true">
            <span className="sr-only">{slides[index].alt}, photo </span>
            <b>0{index + 1}</b> / 0{slides.length}
          </span>
          <button type="button" onClick={() => change(-1)} aria-label="Photo précédente"><ArrowLeft /></button>
          <button type="button" onClick={() => change(1)} aria-label="Photo suivante"><ArrowRight /></button>
        </div>
      </div>
    </section>
  );
}
