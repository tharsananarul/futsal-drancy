import { CLUB_DATA } from '../../data/clubData';
import { getAssetPath } from '../../utils/assets';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="club-name">
      <div className="hero-scene">
        <img className="hero-photo" src={getAssetPath('images/futsal-drancy-1440.webp')}
          srcSet={`${getAssetPath('images/futsal-drancy-840.webp')} 840w, ${getAssetPath('images/futsal-drancy-1440.webp')} 1440w, ${getAssetPath('images/futsal-drancy-2400.webp')} 2400w`}
          sizes="(min-width: 100rem) 100rem, 100vw" width={1440} height={878} fetchPriority="high"
          alt="Les deux rangs de jeunes du Futsal Drancy en jaune et leur entraîneur devant le but" />
        <div className="hero-identity">
          <h1 className="hero-heading" id="club-name">Futsal <span>Drancy</span></h1>
          <p className="hero-motto">{CLUB_DATA.motto}</p>
          <p className="hero-season">Saison {CLUB_DATA.season.replace('-', '–')}</p>
        </div>
      </div>
    </section>
  );
}
