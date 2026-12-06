import { Link } from 'react-router-dom';
import { CLUB_DATA } from '../data/clubData';

const { email, address } = CLUB_DATA.contact;

function ClubEmail() {
  return <a href={`mailto:${email}`}>{email}</a>;
}

function Privacy() {
  return (
    <>
      <h1 className="text-fluid-h1">Politique de confidentialité</h1>
      <section>
        <h2>Qui utilise vos données ?</h2>
        <p>Le Futsal Drancy est responsable des données traitées sur le site. Vous pouvez nous joindre à l’adresse <ClubEmail /> ou au {address}.</p>
      </section>
      <section>
        <h2>Formulaires de contact et de réservation</h2>
        <p>Le formulaire de contact nous transmet votre nom, votre prénom, votre adresse e-mail et votre message. Nous utilisons ces données pour répondre, sur la base de l’intérêt légitime du club à traiter les demandes qui lui sont adressées. Évitez de joindre des informations sensibles.</p>
        <p>Pour une réservation, nous recevons aussi votre numéro de téléphone et le détail du panier. Ces informations nous servent à traiter votre demande, à vérifier la disponibilité et à organiser le retrait, dans le cadre des démarches que vous engagez avant un éventuel achat. Les champs demandés servent au traitement de votre demande.</p>
        <p>Selon la configuration du site, votre messagerie prépare un brouillon ou Formspree transmet le formulaire. Les personnes chargées du contact ou de la boutique au sein du club reçoivent votre demande. Les échanges sont conservés le temps de traiter la demande et d’assurer son suivi. Une obligation légale ou un litige peut justifier une conservation plus longue. Lorsque le club utilise Formspree, le prestataire peut traiter des données en dehors de l’Union européenne. Pour connaître les modalités applicables, consultez la <a href="https://formspree.io/legal/privacy-policy/">politique de Formspree</a> ou contactez le club.</p>
      </section>
      <section>
        <h2>Cookies et statistiques</h2>
        <p>Le site enregistre votre préférence de cookies pendant six mois. Le panier est gardé dans le stockage de votre navigateur jusqu’à son envoi, sa suppression ou l’effacement des données du site.</p>
        <p>Si la mesure d’audience est activée et si vous l’acceptez, Umami Cloud reçoit les pages consultées pour produire des statistiques de fréquentation. Les données saisies dans les formulaires et les détails du panier ne lui sont pas transmis. Vous pouvez retirer votre accord depuis « Préférences cookies » en bas de page. La <a href="https://umami.is/privacy">politique d’Umami</a> décrit le traitement par ce service.</p>
      </section>
      <section>
        <h2>Vos droits</h2>
        <p>Selon le traitement, vous pouvez demander l’accès à vos données, leur rectification, leur effacement, leur limitation ou leur portabilité. Vous pouvez aussi vous opposer aux traitements fondés sur l’intérêt légitime et retirer votre consentement à la mesure d’audience. Écrivez-nous à <ClubEmail />. Vous pouvez également <a href="https://www.cnil.fr/fr/plaintes">adresser une réclamation à la CNIL</a>.</p>
      </section>
    </>
  );
}

function Terms() {
  return (
    <>
      <h1 className="text-fluid-h1">Conditions générales</h1>
      <section>
        <h2>Le site du club</h2>
        <p>Ce site est édité par le Futsal Drancy et hébergé par GitHub Pages. Il présente le club, ses équipes, le calendrier, les inscriptions et la boutique. En cas de changement de créneau ou de lieu, vérifiez l’information auprès du club.</p>
      </section>
      <section>
        <h2>Réserver et retirer un article</h2>
        <p>Le formulaire de la boutique permet d’envoyer une demande de réservation. Les prix sont affichés en euros. La demande ne déclenche aucun paiement. Le club vérifie le stock et vous indique quand récupérer votre article au {address}.</p>
        <p>Le paiement se fait au gymnase lors du retrait. Le club ne livre pas à domicile. Pour modifier ou annuler une demande avant le retrait, écrivez à <ClubEmail />. Vos droits prévus par la loi s’appliquent en fonction des conditions de l’achat.</p>
      </section>
      <section>
        <h2>Coordonnées du club</h2>
        <p>Pour toute question sur le site, une réservation ou un article, contactez le Futsal Drancy à l’adresse <ClubEmail />. Le traitement des données est décrit dans la <Link to="/confidentialite">politique de confidentialité</Link>.</p>
      </section>
    </>
  );
}

export default function Legal({ page }: { page: 'privacy' | 'terms' }) {
  return (
    <article className="section-container legal-content max-w-3xl py-12 md:py-20">
      {page === 'privacy' ? <Privacy /> : <Terms />}
    </article>
  );
}
