import { Link } from 'react-router-dom';
import { Mail, CheckCircle2, UserPlus, HeartHandshake } from 'lucide-react';

export default function Registration() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-navy-dark">

      <div className="section-container relative z-10">
        {/* Header */}
        <div
          className="text-center space-y-3 mb-12 mx-auto max-w-2xl"
        >
          <h1 className="text-fluid-h1 text-white font-display font-black uppercase tracking-tight">
            INSCRIPTION & <span className="text-accent">TARIFS.</span>
          </h1>
          <p className="text-gray-400 text-fluid-body max-w-md mx-auto font-medium">
            Rejoignez le Futsal Drancy. Suivez le guide ci-dessous pour valider votre licence.
          </p>
        </div>

        {/* Timeline Process */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
          {[
            { step: '1', title: 'Demander le dossier', desc: 'Contactez le club pour obtenir la fiche d’inscription de la saison et la liste des pièces à fournir.', highlight: false },
            { step: '2', title: 'Remplir', desc: 'Complétez les documents et joignez votre certificat médical.', highlight: false },
            { step: '3', title: 'Déposer', desc: 'Déposez votre dossier complet avec le règlement lors des permanences au Gymnase Joliot-Curie.', highlight: true }
          ].map((item, idx) => (
            <div
              key={idx}
              className={`glass-card p-6 md:p-7 rounded-3xl flex flex-col items-center text-center relative overflow-hidden border border-white/10 ${
                item.highlight ? 'border-accent/40 bg-accent/[0.04]' : ''
              }`}
            >
              {item.highlight && <div className="absolute top-0 inset-x-0 h-1 bg-accent" />}
              <span className="w-11 h-11 md:w-12 md:h-12 bg-blue-surface border border-blue-edge rounded-2xl flex items-center justify-center mb-4">
                <span className="text-lg md:text-xl font-display font-black text-accent">{item.step}</span>
              </span>
              <h3 className="mb-2">
                {item.title}
              </h3>
              <p className="text-fluid-body">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div
          className="glass-card p-6 md:p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between mb-16 max-w-4xl mx-auto bg-accent/5 border border-accent/25 gap-4"
        >
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-lg md:text-xl text-white font-display font-black uppercase tracking-wide">
              Dossier d’inscription
            </h3>
            <p className="text-gray-200 text-sm">Le club vous transmet le dossier et vous indique les prochaines permanences.</p>
          </div>
          <Link to="/contact" className="btn-accent lift-button gap-2 shrink-0 w-full md:w-auto">
            <Mail size={16} aria-hidden="true" />
            Demander le dossier
          </Link>
        </div>

        {/* Tariffs Section */}
        <div className="space-y-8 max-w-4xl mx-auto mb-20">
          <div className="text-center space-y-2">
            <h2 className="text-fluid-h2 text-white font-display font-black uppercase">
              Tarifs des <span className="text-accent">Licences</span>
            </h2>
            <p className="text-gray-400 text-xs font-medium">Cotisation annuelle comprenant le pack équipement officiel</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card p-6 md:p-7 rounded-3xl border border-white/10">
              <div className="flex justify-between items-start mb-4 pb-4 border-b border-white/5">
                <div>
                  <h4 className="text-lg md:text-xl text-white font-display font-bold uppercase">École de Futsal</h4>
                  <span className="text-[10px] text-accent uppercase tracking-widest font-black">U7 à U13</span>
                </div>
                <span className="text-2xl md:text-3xl font-display font-black text-white">160€</span>
              </div>
              <ul className="space-y-2.5">
                <li className="flex items-center text-gray-300 text-xs font-medium"><CheckCircle2 size={14} className="text-accent mr-2.5 shrink-0" /> Pack équipement complet inclus</li>
                <li className="flex items-center text-gray-300 text-xs font-medium"><CheckCircle2 size={14} className="text-accent mr-2.5 shrink-0" /> 2 entraînements hebdomadaires</li>
                <li className="flex items-center text-gray-300 text-xs font-medium"><CheckCircle2 size={14} className="text-accent mr-2.5 shrink-0" /> Plateau & compétition le week-end</li>
              </ul>
            </div>

            <div className="glass-card p-6 md:p-7 rounded-3xl border border-white/10">
              <div className="flex justify-between items-start mb-4 pb-4 border-b border-white/5">
                <div>
                  <h4 className="text-lg md:text-xl text-white font-display font-bold uppercase">Pré-Formation & Compétition</h4>
                  <span className="text-[10px] text-accent uppercase tracking-widest font-black">U14 à Séniors</span>
                </div>
                <span className="text-2xl md:text-3xl font-display font-black text-white">180€</span>
              </div>
              <ul className="space-y-2.5">
                <li className="flex items-center text-gray-300 text-xs font-medium"><CheckCircle2 size={14} className="text-accent mr-2.5 shrink-0" /> Pack équipement compétition complet</li>
                <li className="flex items-center text-gray-300 text-xs font-medium"><CheckCircle2 size={14} className="text-accent mr-2.5 shrink-0" /> Encadrement par coachs diplômés FFF</li>
                <li className="flex items-center text-gray-300 text-xs font-medium"><CheckCircle2 size={14} className="text-accent mr-2.5 shrink-0" /> Suivi administratif et médical</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Recruitment / Volunteer Section */}
        <div
          className="max-w-4xl mx-auto p-6 md:p-10 glass-card rounded-3xl border border-accent/20 bg-accent/5 relative overflow-hidden"
        >
          <div className="relative z-10 space-y-6">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-accent font-black tracking-widest uppercase text-[10px]">REJOINDRE L'ENCADREMENT</span>
              <h2>
                VOUS SOUHAITEZ <span className="text-accent">S'INVESTIR DANS LE CLUB ?</span>
              </h2>
              <p className="text-gray-300 text-xs md:text-sm leading-relaxed font-medium">
                Le club cherche des bénévoles, des dirigeants et des éducateurs pour encadrer les équipes et aider lors des événements.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-blue-surface p-4 md:p-5 rounded-2xl border border-blue-edge flex items-start space-x-3">
                <UserPlus size={20} className="text-accent shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-white text-sm font-bold uppercase mb-1">Devenir Coach / Éducateur</h3>
                  <p className="text-gray-400 text-xs">Encadrez les séances des jeunes équipes.</p>
                </div>
              </div>
              <div className="bg-blue-surface p-4 md:p-5 rounded-2xl border border-blue-edge flex items-start space-x-3">
                <HeartHandshake size={20} className="text-accent shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-white text-sm font-bold uppercase mb-1">Être Bénévolat / Dirigeant</h3>
                  <p className="text-gray-400 text-xs">Participez à la logistique, la buvette et l'accueil lors des matchs.</p>
                </div>
              </div>
            </div>

            <div className="pt-2 text-center md:text-left">
              <a href="mailto:550738@lpiff.fr" className="inline-flex items-center gap-2 text-sm text-accent underline">
                <span>Nous contacter pour postuler</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
