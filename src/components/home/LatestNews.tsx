import { Link } from 'react-router-dom';
import newsItems from '../../data/actualites.json';
import { getAssetPath } from '../../utils/assets';

export default function LatestNews() {
  return (
    <section className="bg-navy-dark">
      <div className="section-container">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-fluid-h2"><span className="text-accent">Actualités</span> du club</h2>
          <Link to="/news" className="inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4">Toutes les actualités</Link>
        </div>
        <ul className="news-layout">
          {newsItems.slice(0, 3).map(item => (
            <li key={item.id}>
              <article className="news-story">
                <a href={item.instagramUrl} className="block">
                  <img src={getAssetPath(item.image)} alt={item.imageAlt} width={1080} height={1080}
                    loading="lazy" decoding="async" className="news-photo" />
                </a>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-accent">{item.date}</p>
                  <h3 className="mt-1 text-fluid-h3">
                    <a href={item.instagramUrl} className="hover:text-accent hover:underline">{item.title}</a>
                  </h3>
                  <p className="mt-1 text-fluid-body">{item.excerpt}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
