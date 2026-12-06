import { Link } from 'react-router-dom';
import { clubPhotos } from '../../data/clubPhotos';

export default function RecruitmentSection() {
  return (
    <section className="bg-primary">
      <div className="section-container grid gap-6 items-center md:grid-cols-[1.2fr_1fr] md:gap-12">
        <div className="teams-photo">
          <img {...clubPhotos.u11} loading="lazy" className="w-full aspect-[16/10] object-cover" />
        </div>
        <div>
          <h2>Nos <span className="text-accent">équipes</span></h2>
          <p className="my-4 max-w-md">De l’école de futsal aux seniors, découvrez les groupes féminins et masculins qui portent les couleurs de Drancy.</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/team" className="btn-accent">Découvrir les équipes</Link>
            <Link to="/registration" className="btn-outline">S’inscrire</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
