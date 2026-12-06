import { Link } from 'react-router-dom';
import { useState } from 'react';
import { CLUB_DATA } from '../data/clubData';
import { clubPhotos } from '../data/clubPhotos';
import { StaffDirectory } from './Organigramme';

const sections = [
  { id: 'garcons', label: 'Masculins' },
  { id: 'filles', label: 'Féminines' },
  { id: 'organigramme', label: 'Organigramme' },
] as const;

const youthPhotos = [
  { name: 'U8', photo: clubPhotos.u8, caption: 'Entraînement du 7 novembre', position: 'center 5%' },
  { name: 'U11', photo: clubPhotos.u11, caption: 'Match du 8 novembre', position: 'center 50%' },
  { name: 'U10', photo: clubPhotos.u10, caption: 'Entraînement du 21 novembre', position: 'center 22%' },
];

export default function Team() {
  const { season, teams } = CLUB_DATA;
  const [activeSection, setActiveSection] = useState<(typeof sections)[number]['id']>('garcons');

  return (
    <div className="bg-navy-dark">
      <div className="section-container max-w-6xl">
        <div className="mb-6 space-y-3">
          <p className="text-sm font-bold text-accent">Saison {season.replace('-', '–')}</p>
          <h1 className="text-fluid-h1">Les équipes du <span className="text-accent">Futsal Drancy</span></h1>
        </div>

        <div role="group" aria-label="Sections du club" className="mb-8 flex flex-wrap gap-1 border-b border-white/20 sm:gap-4">
          {sections.map(({ id, label }) => (
            <button type="button" key={id} aria-pressed={activeSection === id} aria-controls="team-panel"
              onClick={() => setActiveSection(id)}
              className="min-h-11 border-b-2 border-transparent px-2 text-sm font-bold hover:text-accent aria-pressed:border-accent aria-pressed:text-accent sm:px-4">
              {label}
            </button>
          ))}
        </div>

        <section key={activeSection} id="team-panel" className="team-panel" aria-labelledby="team-panel-title">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-x-4">
            <h2 id="team-panel-title" className="text-fluid-h2">
              {activeSection === 'organigramme' ? 'Dirigeants et éducateurs' : activeSection === 'garcons' ? 'Équipes masculines' : 'Équipes féminines'}
            </h2>
            {activeSection !== 'organigramme' && (
              <Link to="/calendar" className="inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4">Matchs et résultats</Link>
            )}
          </div>
          {activeSection === 'organigramme' ? (
            <StaffDirectory />
          ) : (
            <>
              {activeSection === 'garcons' && (
                <figure className="senior-feature">
                  <img {...clubPhotos.seniorsR3} className="w-full" />
                  <figcaption>
                    <span className="sports-kicker">Seniors masculins</span>
                    <h3>Régional 3 <span>· Poule B</span></h3>
                    <p>Drancy et Marcouville avant le coup d’envoi du 21 novembre 2026.</p>
                    <Link to="/calendar" className="official-link">Voir le classement ↗</Link>
                  </figcaption>
                </figure>
              )}
              <ul aria-label="Catégories" className="my-6 grid grid-cols-2 gap-x-6 border-y border-white/15 sm:grid-cols-3 lg:grid-cols-4">
                {teams[activeSection].map(team => (
                  <li key={team.name} className="border-b border-white/10 py-3 text-sm font-semibold text-gray-200">
                    {team.name}
                  </li>
                ))}
              </ul>
              {activeSection === 'garcons' && (
                <section className="youth-gallery">
                  <h3>Les jeunes <span className="text-accent">sur le parquet</span></h3>
                  <div>
                    {youthPhotos.map(({ name, photo, caption, position }) => (
                      <figure key={name}>
                        <div><img {...photo} loading="lazy" decoding="async" style={{ objectPosition: position }} /></div>
                        <figcaption><strong>{name}</strong>{caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
        </section>

        {/* Categories Table Section */}
        <div
          className="mx-auto mt-10 max-w-4xl md:mt-16"
        >
          <div className="mb-6 space-y-3 text-center md:mb-10">
            <h2>
              Guide des <span className="text-accent">Catégories</span>
            </h2>
            <p>
              Trouvez votre équipe selon votre année de naissance (Saison {season})
            </p>
          </div>

          <div className="glass-card rounded-[2rem] overflow-x-auto border border-white/10 p-6 md:p-8 space-y-2.5">
            {/* Table Header */}
            <div className="hidden md:grid grid-cols-3 border-b border-white/10 pb-4 px-6 mb-2">
              <span className="text-gray-300 text-[10px] lg:text-xs font-black uppercase tracking-[0.25em] text-center">Année de Naissance</span>
              <span className="text-gray-300 text-[10px] lg:text-xs font-black uppercase tracking-[0.25em] text-center">Catégorie (Masculin / Féminin)</span>
              <span className="text-gray-300 text-[10px] lg:text-xs font-black uppercase tracking-[0.25em] text-center">Tranche d'Âge</span>
            </div>

            {/* Rows */}
            {[
              { year: '2020', cat: 'U6 - U6F', age: 'Dès 5 ans', isYoung: true },
              { year: '2019', cat: 'U7 - U7F', age: '6 ans', isYoung: true },
              { year: '2018', cat: 'U8 - U8F', age: '7 ans', isYoung: true },
              { year: '2017', cat: 'U9 - U9F', age: '8 ans', isYoung: true },
              { year: '2016', cat: 'U10 - U10F', age: '9 ans', isYoung: true },
              { year: '2015', cat: 'U11 - U11F', age: '10 ans', isYoung: true },
              { year: '2014', cat: 'U12 - U12F', age: '11 ans', isYoung: true },
              { year: '2013', cat: 'U13 - U13F', age: '12 ans', isYoung: true },
              { year: '2012', cat: 'U14 - U14F', age: '13 ans' },
              { year: '2011', cat: 'U15 - U15F', age: '14 ans' },
              { year: '2010', cat: 'U16 - U16F', age: '15 ans' },
              { year: '2009', cat: 'U17 - U17F', age: '16 ans' },
              { year: '2008', cat: 'U18 - U18F', age: '17 ans' },
              { year: '2007', cat: 'U19 - U19F', age: '18 ans' },
              { year: '1991 à 2006', cat: 'Séniors - Séniors F', age: '19 à 34 ans', isSenior: true },
            ].map((row, i) => (
              <div
                key={i}
                className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-0 bg-blue-surface/50 hover:bg-blue-surface border border-blue-edge/60 md:border-transparent p-4 md:p-3.5 rounded-2xl md:rounded-xl transition-all duration-300 items-center group cursor-default"
              >
                {/* Year */}
                <div className="flex justify-between md:justify-center items-center">
                  <span className="md:hidden text-gray-300 text-[9px] font-black uppercase tracking-wider">Année</span>
                  <span className="text-accent font-display font-black text-sm lg:text-base tracking-wide transition-transform">
                    {row.year}
                  </span>
                </div>

                {/* Category tag box */}
                <div className="flex justify-between md:justify-center items-center md:border-x md:border-white/5 px-2">
                  <span className="md:hidden text-gray-300 text-[9px] font-black uppercase tracking-wider">Catégorie</span>
                  <span className={`font-bold text-xs lg:text-sm uppercase px-4 py-1.5 rounded-xl ${
                    row.isYoung
                      ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                      : row.isSenior
                      ? 'bg-accent/10 text-accent border border-accent/20'
                      : 'bg-blue-surface text-white/80 border border-blue-edge'
                  }`}>
                    {row.cat}
                  </span>
                </div>

                {/* Age */}
                <div className="flex justify-between md:justify-center items-center">
                  <span className="md:hidden text-gray-300 text-[9px] font-black uppercase tracking-wider">Âge</span>
                  <span className="text-gray-300 font-semibold text-xs lg:text-sm uppercase tracking-wider">
                    {row.age}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 text-center">
          <Link to="/registration" className="btn-accent inline-flex">Consulter les inscriptions</Link>
        </div>
      </div>
    </div>
  );
}
