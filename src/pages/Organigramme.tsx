import ClubHeading from '../components/ui/ClubHeading';
import { CLUB_DATA } from '../data/clubData';

const groups = [
  { title: 'Direction', members: [
    ['Rodolphe Bleubar', 'Président'],
    ['Paulo Pereira Lima', 'Vice-président'],
  ] },
  { title: 'Administration et finances', members: [
    ['Nabila Tir', 'Secrétaire générale, arbitrage et Programme éducatif fédéral'],
    ['Annie Guyot', 'Trésorière'],
  ] },
  { title: 'Encadrement sportif', members: [
    ['Stéphane Smague', 'Projet sportif et direction technique'],
    ['Kahina Belkorchia', 'Futsal féminin et communication'],
    ['Saer Wade', 'Dirigeant des seniors masculins'],
  ] },
  { title: 'Vie du club', members: [
    ['Olivier Flury', 'Équipement'],
    ['Nelly Bleubar', 'Buvette'],
  ] },
];

export function StaffDirectory() {
  const { email } = CLUB_DATA.contact;
  return (
    <div className="staff-directory">
      <p>La boîte mail du club est commune. Le lien sous chaque nom précise le destinataire dans l’objet du message.</p>
      {groups.map(group => (
        <section key={group.title} className="staff-group">
          <h2>{group.title}</h2>
          <ul>{group.members.map(([name, role]) => (
            <li key={name}>
              <span className="staff-initials" aria-hidden="true">{name.split(' ').map(part => part[0]).join('')}</span>
              <div>
                <p className="staff-role">{role}</p>
                <h3>{name}</h3>
                <a aria-label={`Écrire à ${name} via ${email}`}
                  href={`mailto:${email}?subject=${encodeURIComponent('À l’attention de ' + name)}`}>{email}</a>
              </div>
            </li>
          ))}</ul>
        </section>
      ))}
    </div>
  );
}

export default function Organigramme() {
  return (
    <article className="section-container">
      <ClubHeading label="Notre collectif" title={<>Organigramme <span className="text-accent">du club</span></>} />
      <StaffDirectory />
    </article>
  );
}
