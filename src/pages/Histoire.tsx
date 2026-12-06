import { Link } from 'react-router-dom';
import { getAssetPath } from '../utils/assets';

const foundations = [
  ['2003–2004', 'Création du club', 'Le Futsal Drancy démarre avec une quinzaine de licenciés.'],
  ['2010–2011', 'Premières catégories jeunes', 'Le club enregistre ses premières licences en U15 à U17.'],
  ['2011–2012', 'Création de la section féminine', 'Les premières joueuses prennent leur licence et une équipe féminine s’engage en Critérium.'],
  ['2012–2013', 'Ouverture aux U10 à U12', 'La filière jeunes s’élargit avec les premières licences dans ces catégories.'],
  ['2013–2014', 'Naissance de l’école de futsal', 'Le club accueille ses premiers licenciés en U6 à U9.'],
  ['2016–2017', 'Première équipe U18', 'Une équipe U18 s’engage pour la première fois en championnat.'],
  ['2017–2018', 'Réorganisation des championnats', 'Le club évolue en Régional 3 après la réorganisation, puis est relégué en Départemental 1 en fin de saison.'],
  ['2020–2022', 'Fermeture des installations sportives', 'La pandémie de Covid-19 entraîne la fermeture des installations sportives.'],
  ['2021–2022', 'Développement des jeunes et des féminines', 'Les U9, U11, U13 et U15 s’engagent en Critérium et la section féminine rejoint le championnat régional en R2.'],
] as const;

const recentSeasons = [
  ['2023–2024', 'Les féminines championnes de R2', 'L’équipe accède au Régional 1 pour la saison 2024–2025.'],
  ['2024–2025', 'Premiers U16 et titre des U18', 'Les U16 font leurs débuts en championnat. Champions de R3, les U18 montent en R2 pour 2025–2026. Les féminines retrouvent la R2 en fin de saison.'],
  ['2025–2026', 'Double accession des équipes premières', 'Les seniors masculins montent en R3 et les seniors féminines en R1 pour la saison 2026–2027.'],
] as const;

const distinctions = [
  ['2018–2026', 'Tout Pour Les Femmes', 'Cette distinction récompense les initiatives du club pour développer la pratique du futsal et la féminiser.'],
  ['2020–2021', 'Label Jeunes Futsal Excellence', 'Le label distingue le travail d’accueil, de formation et d’encadrement des jeunes.'],
  ['2022–2023', 'Lauréat régional du Challenge PEF', 'Le club est invité à Clairefontaine pour ses actions éducatives, citoyennes et sociales.'],
  ['2023–2026', 'Label Jeunes FFF Crédit Agricole Or', 'Le label récompense le projet de formation des jeunes.'],
  ['2025–2026', 'Lauréat départemental du PEF', 'Le District de Seine-Saint-Denis distingue le club, qui est de nouveau invité à Clairefontaine.'],
  ['2025–2026', 'Trophée de l’engagement associatif', 'La Ville de Drancy distingue six jeunes licenciés pour leur investissement dans la vie du club.'],
] as const;

export default function Histoire() {
  return (
    <article className="history-page">
      <header className="bg-primary">
        <div className="section-container history-intro">
          <div>
            <h1>Histoire <span className="text-accent">du club</span></h1>
            <p className="mt-4 max-w-[46ch]">
              Fondé en 2003–2004 avec une quinzaine de licenciés, le Futsal Drancy grandit en ouvrant ses premières catégories jeunes, sa section féminine puis son école de futsal.
            </p>
            <p className="history-stat">
              <strong>≈ 350</strong>
              <span>licenciés<br />en 2025–2026</span>
            </p>
          </div>
          <figure>
            <img src={getAssetPath('images/IMG-20250615-WA0070.jpg')}
              alt="De jeunes joueurs du Futsal Drancy en jaune et bleu lors d’une rencontre en salle"
              width={1440} height={1080} decoding="async" className="history-photo" />
            <figcaption className="mt-2 text-xs text-blue-copy">Archives du Futsal Drancy, 2025</figcaption>
          </figure>
        </div>
      </header>

      <section className="section-container history-chapter" aria-labelledby="history-foundations">
        <div>
          <p className="history-date">2003–2022</p>
          <h2 id="history-foundations">Les fondations</h2>
          <figure className="mt-6"><img src={getAssetPath('images/IMG-20250528-WA0006.jpg')} alt="Les jeunes en cercle autour de leurs encadrants dans le gymnase" loading="lazy" className="history-photo" /><figcaption className="text-xs mt-2">Les jeunes à l’entraînement, archives de mai 2025</figcaption></figure>
        </div>
        <ol className="history-timeline" role="list">
          {foundations.map(([season, name, description]) => (
            <li key={name}>
              <p className="history-date">{season}</p>
              <div>
                <h3>{name}</h3>
                <p className="mt-1">{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-primary" aria-labelledby="history-results">
        <div className="section-container">
          <p className="history-date">2023–2026</p>
          <h2 id="history-results">Titres et accessions</h2>
          <ol className="mt-5 grid gap-3 md:grid-cols-3 md:gap-4" role="list">
            {recentSeasons.map(([season, name, description]) => (
              <li key={name} className="history-result">
                <p className="history-date">{season}</p>
                <h3 className="mt-2">{name}</h3>
                <p className="mt-2">{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-container" aria-labelledby="history-awards">
        <h2 id="history-awards">Labels et distinctions</h2>
        <ul className="mt-5 grid gap-x-6 sm:grid-cols-2" role="list">
          {distinctions.map(([season, name, description]) => (
            <li key={name} className="border-t border-blue-edge py-4">
              <p className="history-date">{season}</p>
              <h3 className="mt-1">{name}</h3>
              <p className="mt-1">{description}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm">D’après le document historique du Futsal Drancy.</p>
        <Link to="/organigramme" className="btn-accent lift-button mt-5 inline-flex">Voir l’organigramme</Link>
      </section>
    </article>
  );
}
