import FeaturedEvent from '../components/home/FeaturedEvent';
import { Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getAssetPath } from '../utils/assets';
import { CLUB_DATA } from '../data/clubData';
import actualitesData from '../data/actualites.json';

interface Actualite {
  id: number;
  title: string;
  date: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  instagramUrl: string;
}

export default function NewsPage() {
  const actualites: Actualite[] = actualitesData;

  return (
    <div className="relative min-h-screen overflow-hidden bg-navy-dark">

      <div className="section-container relative z-10">
        {/* Header */}
        <div
          className="text-center space-y-3 mb-12 mx-auto max-w-2xl"
        >
          <h1 className="text-fluid-h1 text-white font-display font-black uppercase tracking-tight">
            Les <span className="text-accent">actualités</span> du club
          </h1>
          <p className="text-gray-400 text-fluid-body max-w-md mx-auto font-medium">
            Les nouvelles du club, les tournois et les informations pratiques.
          </p>
          <Link to="/calendar" className="btn-outline lift-button mt-2 inline-flex">Prochains matchs et résultats</Link>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 max-w-5xl mx-auto gap-5 md:gap-6">
          {actualites.map(item => (
            <article
              key={item.id}
              className="glass-card card-hover overflow-hidden flex flex-col justify-between rounded-3xl border border-white/10 group"
            >
              <div className="space-y-3">
                <a href={item.instagramUrl} target="_blank" rel="noopener noreferrer" className="block bg-navy-dark">
                  <img
                    src={getAssetPath(item.image)}
                    alt={item.imageAlt}
                    className="aspect-square w-full object-contain"
                    loading="lazy"
                  />
                </a>

                <div className="space-y-2 px-4 md:px-5">
                  <div className="flex items-center justify-between text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                    <span className="flex items-center space-x-1.5">
                      <Calendar size={11} className="text-accent/70" />
                      <span>{item.date}</span>
                    </span>

                  </div>

                  <h2 className="text-base text-white font-display font-black uppercase leading-tight group-hover:text-accent transition-colors ">
                    {item.title}
                  </h2>
                  <p className="text-gray-300 text-sm leading-relaxed font-medium">
                    {item.excerpt}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-4 md:p-5 pt-0 mt-3 flex items-center justify-between">
                <a
                  href={item.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center text-accent text-sm font-semibold hover:underline"
                >
                  <span>Voir la publication sur Instagram</span>
                </a>

              </div>
            </article>
          ))}
        </div>
        <div className="mt-8 text-center">
          <a href={CLUB_DATA.contact.socials.instagram} className="btn-accent inline-flex">Suivre le club sur Instagram</a>
        </div>
      </div>
      <FeaturedEvent />
    </div>
  );
}
