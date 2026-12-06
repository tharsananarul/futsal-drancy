import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="section-container py-20 text-center">
      <p className="text-accent font-bold mb-3">Erreur 404</p>
      <h1 className="text-fluid-h1">Page introuvable</h1>
      <p className="mt-4 text-base">Cette adresse a peut-être changé.</p>
      <Link to="/" className="btn-accent inline-flex mt-6">Retour à l’accueil</Link>
    </div>
  );
}
