import { NavLink } from 'react-router-dom';
import { Facebook, Instagram, Mail, Video } from 'lucide-react';
import { getAssetPath } from '../../utils/assets';
import { CLUB_DATA } from '../../data/clubData';

const links = [
  { label: 'Accueil', path: '/' },
  { label: 'Le club', path: '/histoire' },
  { label: 'Équipes', path: '/team' },
  { label: 'Actualités', path: '/news' },
  { label: 'Calendrier', path: '/calendar' },
  { label: 'Boutique', path: '/boutique' },
  { label: 'Inscriptions', path: '/registration' },
  { label: 'Contact', path: '/contact' },
];

export default function Footer({ openCookieSettings }: { openCookieSettings: () => void }) {
  const { contact, name, motto, season } = CLUB_DATA;

  return (
    <footer className="border-t border-blue-edge bg-primary">
      <div className="section-container">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <a href="#contenu" className="mascot-return" aria-label="Retour en haut de page">
                <img src={getAssetPath('images/mascotte-hyene.webp')} alt="" width={48} height={72} loading="lazy" />
                <span aria-hidden="true">↑</span>
              </a>
              <span className="font-display font-bold text-2xl uppercase text-white">{name}</span>
            </div>
            <p className="text-sm text-gray-300">{motto}</p>
            <div className="flex gap-2">
              {[
                { icon: Instagram, url: contact.socials.instagram, label: 'Instagram' },
                { icon: Facebook, url: contact.socials.facebook, label: 'Facebook' },
                { icon: Video, url: contact.socials.highlights, label: 'Vidéos des matchs' },
                { icon: Mail, url: `mailto:${contact.email}`, label: 'Écrire au club' },
              ].map(({ icon: Icon, url, label }) => (
                <a key={label} href={url} aria-label={label}
                  className="w-10 h-10 rounded-xl border border-white/20 flex items-center justify-center text-gray-200 hover:bg-accent hover:text-navy-dark">
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Pied de page" className="space-y-3">
            <h2 className="font-display font-bold uppercase text-base">Navigation</h2>
            <ul className="grid grid-cols-2 gap-3">
              {links.map(link => (
                <li key={link.path}><NavLink to={link.path} end className="text-sm text-gray-300 hover:text-accent">{link.label}</NavLink></li>
              ))}
            </ul>
          </nav>

          <div className="space-y-3">
            <h2 className="font-display font-bold uppercase text-base">Le gymnase et le club</h2>
            <address className="not-italic text-sm text-gray-300 space-y-2">
              <p className="text-sm">{contact.address}</p>
              <a className="block hover:text-accent" href={`tel:${contact.phone.replaceAll(' ', '')}`}>{contact.phone}</a>
              <a className="block hover:text-accent" href={`mailto:${contact.email}`}>{contact.email}</a>
            </address>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-sm text-gray-300">
          <p className="text-sm">© 2026 {name}, saison {season}</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <NavLink to="/conditions-generales" className="underline hover:text-accent">Conditions générales</NavLink>
            <NavLink to="/confidentialite" className="underline hover:text-accent">Confidentialité</NavLink>
            <button type="button" onClick={openCookieSettings} className="text-left underline hover:text-accent">Préférences cookies</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
