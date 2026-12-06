import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { clubAffiliation, federationCompetitions } from '../../data/competitions';
import { fixtures, snapshotDate, standings, standingsSource, teamSource } from '../../data/seniorsR3';
import { getAssetPath } from '../../utils/assets';

export default function CalendarSection({ heading: Heading = 'h2' }: { heading?: 'h1' | 'h2' }) {
  const reduced = useReducedMotion();
  const court = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const element = court.current;
    if (!element || reduced) return;
    let active = true;
    let cancel: (() => void) | undefined;
    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const { gsap } = await import('gsap');
      if (!active) return;
      const lines = element.querySelectorAll('path');
      const ctx = gsap.context(() => {
        gsap.fromTo(lines, { strokeDasharray: 1, strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 0.85, stagger: 0.1, ease: 'power2.out' });
      }, element);
      cancel = () => ctx.revert();
    });
    observer.observe(element);
    return () => { active = false; observer.disconnect(); cancel?.(); };
  }, [reduced]);

  return (
    <section id="rencontres" className="match-centre" aria-labelledby="match-heading">
      <div className="section-container">
        <header className="match-heading">
          <div><p className="sports-kicker">Seniors masculins · Régional 3 · Poule B</p>
            <Heading id="match-heading">Matchs <span>et résultats</span></Heading>
            <p className="snapshot">Données SportCorico du {snapshotDate} · Hors direct</p>
          </div>
          <div className="match-official">
            <div className="mascot-stage">
            <svg ref={court} viewBox="0 0 320 144" fill="none" aria-hidden="true">
              <path pathLength="1" d="M6 6h308v132H6z M160 6v132" />
              <path pathLength="1" d="M188 72a28 28 0 1 1-56 0 28 28 0 1 1 56 0 M6 30a42 42 0 0 1 0 84 M314 30a42 42 0 0 0 0 84" />
            </svg>
            <motion.img src={getAssetPath('images/mascotte-hyene.webp')} alt="La hyène du club avec son ballon"
              width={480} height={719} initial={false} whileInView={reduced ? undefined : {rotate: [-4, 2, 0], y: [3,-4,0]}}
              viewport={{once:true}} transition={{duration:.65}} />
            </div>
            <a className="official-link" href={federationCompetitions}>Matchs et classement FFF ↗</a>
            <p className="source-note">Drancy Futsal · Club {clubAffiliation}</p>
          </div>
        </header>
        <div className="match-grid">
          <div className="fixtures">
            {fixtures.map(match => (
              <article className="fixture" key={match.title}>
                <header><h3>{match.title}</h3><p>{match.date}</p></header>
                <div className="fixture-teams">
                  <div><img src={getAssetPath('assets/logos/drancy-futsal.png')} alt="" /><strong>Futsal Drancy 1</strong></div>
                  <strong className="score">{match.value}</strong>
                  <div><img src={getAssetPath('assets/logos/clubs/' + match.logo)} alt="" /><strong>{match.opponent}</strong></div>
                </div>
              </article>
            ))}
            <p className="source-note">Le score du 5 décembre à Rosny reste à confirmer. <a href={teamSource}>Calendrier SportCorico</a></p>
            <a className="btn-accent inline-flex" href="https://paris-idf.fff.fr/competitions/">Compétitions de la Ligue Paris Île-de-France ↗</a>
          </div>
          <div className="standings">
            <h3>Classement</h3>
            <table><caption className="sr-only">Régional 3, poule B, relevé du {snapshotDate}</caption>
              <thead><tr><th scope="col">Rang</th><th scope="col">Équipe</th><th scope="col">Pts</th><th scope="col"><abbr title="Matchs joués">MJ</abbr></th></tr></thead>
              <tbody>{standings.map(([team, points, played], index) => (
                <tr key={team} className={team === 'Futsal Drancy 1' ? 'our-team' : undefined}>
                  <td>{index + 1}</td><th scope="row">{team}</th><td>{points}</td><td>{played}</td>
                </tr>
              ))}</tbody>
            </table>
            <a href={federationCompetitions} className="official-link">Consulter le classement sur la FFF ↗</a>
            <p className="source-note"><a href={standingsSource}>Source du classement · SportCorico</a></p>
          </div>
        </div>
      </div>
    </section>
  );
}
