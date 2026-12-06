import { CLUB_DATA } from '../../data/clubData';

export default function PartnersSection() {
  return (
    <section className="partners">
      <div className="section-container flex flex-col items-center gap-8">
        <h2 className="text-fluid-h2 text-navy-dark">Nos partenaires</h2>
        <div className="partner-logos">
          {CLUB_DATA.partners.map(partner => (
            <img key={partner.name} src={partner.logo} alt={partner.name} loading="lazy"
              className="partner-logo" />
          ))}
        </div>
      </div>
    </section>
  );
}
