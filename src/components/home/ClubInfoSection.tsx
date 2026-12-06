import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CLUB_DATA } from '../../data/clubData';
import { clubPhotos } from '../../data/clubPhotos';
import news from '../../data/actualites.json';

const illustrations = [
  { photo: clubPhotos.u8, position: 'center 4%' },
  { photo: clubPhotos.u11, position: 'center' },
  { photo: clubPhotos.initiation, position: 'center 30%' },
];

export default function ClubInfoSection() {
  const volunteerStory = news.find(item => item.id === 5);
  return (
    <section className="club-values">
      <div className="section-container">
        <div className="values-intro">
          <div>
            <p className="sports-kicker">Depuis la saison 2003–2004</p>
            <h2>Le futsal <span className="text-accent">à Drancy</span></h2>
          </div>
          <div>
            <p>Le club organise des entraînements pour les jeunes et les adultes, en loisir et en compétition.</p>
            <Link className="official-link" to="/histoire">Découvrir notre histoire <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="values-grid">
          {CLUB_DATA.values.map((value, index) => (
            <article key={value.title}>
              <div className="photo-frame">
                <img {...illustrations[index].photo} loading="lazy" decoding="async" className="photo-motion"
                  style={{ objectPosition: illustrations[index].position }} />
              </div>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
              {value.title === 'Citoyenneté' && volunteerStory && (
                <a className="official-link" href={volunteerStory.instagramUrl}>Nos bénévoles à la Foulée de l’aéroport ↗</a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
