import { useRef, useState, type FormEvent } from 'react';
import { Mail, Phone, MapPin, Send, Instagram, Facebook, AlertCircle, Loader2 } from 'lucide-react';

import { Link } from 'react-router-dom';
import { fieldLimits, isEmail, submitForm } from '../utils/forms';
import FormHoneypot from '../components/ui/FormHoneypot';
import { CLUB_DATA } from '../data/clubData';

const formId = import.meta.env.VITE_FORMSPREE_CONTACT_ID?.trim();

export default function Contact() {
  const { address, phone, email, socials } = CLUB_DATA.contact;
  const pending = useRef(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error' | 'email' | 'copy'>('idle');

  const validate = (form: HTMLFormElement) => {
    const newErrors: Record<string, string> = {};
    if (!formData.firstName.trim() || formData.firstName.length > fieldLimits.name) newErrors.firstName = 'Le prénom est requis';
    if (!formData.lastName.trim() || formData.lastName.length > fieldLimits.name) newErrors.lastName = 'Le nom est requis';
    if (!formData.email.trim()) {
      newErrors.email = "L'adresse e-mail est requise";
    } else if (!isEmail(formData.email)) {
      newErrors.email = "L'adresse e-mail n'est pas valide";
    }
    if (!formData.message.trim()) newErrors.message = 'Le message est requis';
    else if (formData.message.length > fieldLimits.message) newErrors.message = 'Le message doit faire 3 000 caractères au maximum';

    setErrors(newErrors);
    const firstInvalid = Object.keys(newErrors)[0];
    if (firstInvalid) (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
    return !firstInvalid;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (pending.current || !validate(form)) return;

    pending.current = true;
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const fields = {
        name: `${formData.firstName.trim()} ${formData.lastName.trim()}`,
        email: formData.email.trim(),
        message: formData.message.trim(),
      };
      const result = await submitForm(formId, fields, form, {
        address: email,
        subject: 'Contact Futsal Drancy',
        body: `${fields.name} — ${fields.email}\n\n${fields.message}`,
      });
      setSubmitStatus(result);
      if (result === 'success') setFormData({ firstName: '', lastName: '', email: '', message: '' });
    } catch {
      setSubmitStatus('error');
    } finally {
      pending.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-navy-dark">

      <div className="section-container relative z-10">
        {/* Header */}
        <div
          className="text-center space-y-3 mb-12 mx-auto max-w-2xl"
        >
          <h1 className="text-fluid-h1 text-white font-display font-black uppercase tracking-tight">
            Contacter <span className="text-accent">le club</span>
          </h1>
          <p className="text-gray-400 text-fluid-body max-w-md mx-auto font-medium">
            Pour une question sur les entraînements, les inscriptions ou la vie du club, écrivez-nous.
          </p>
          <Link to="/registration" className="btn-accent lift-button mt-3 inline-flex">S’inscrire au club</Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 max-w-5xl mx-auto">
          {/* Info Side */}
          <div className="space-y-8">
            <div className="space-y-2">
              <h2 className="text-fluid-h2">
                Une question ? Écrivez-nous.
              </h2>
              <p className="text-fluid-body">
                Vous pouvez aussi nous joindre aux coordonnées ci-dessous.
              </p>
            </div>

            <div className="space-y-5">
              <div className="glass-card p-4 rounded-2xl flex items-center space-x-4 border border-white/10">
                <div className="w-10 h-10 bg-accent/10 text-accent rounded-xl flex items-center justify-center shrink-0 border border-accent/20">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-white font-display font-bold uppercase text-xs">Gymnase Joliot-Curie</h4>
                  <p className="text-gray-400 text-xs font-medium">{address}</p>
                </div>
              </div>

              <div className="glass-card p-4 rounded-2xl flex items-center space-x-4 border border-white/10">
                <div className="w-10 h-10 bg-accent/10 text-accent rounded-xl flex items-center justify-center shrink-0 border border-accent/20">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="text-white font-display font-bold uppercase text-xs">Téléphone</h4>
                  <p className="text-gray-400 text-xs font-medium"><a href={`tel:${phone.replaceAll(' ', '')}`} className="underline">{phone}</a></p>
                </div>
              </div>

              <div className="glass-card p-4 rounded-2xl flex items-center space-x-4 border border-white/10">
                <div className="w-10 h-10 bg-accent/10 text-accent rounded-xl flex items-center justify-center shrink-0 border border-accent/20">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="text-white font-display font-bold uppercase text-xs">Adresse E-mail</h4>
                  <p className="text-accent text-xs font-bold"><a href={`mailto:${email}`} className="underline">{email}</a></p>
                </div>
              </div>

              {/* Golden Callout Box */}
              <div className="bg-accent text-navy-dark rounded-3xl p-5 md:p-6 shadow-xl space-y-1">
                <span className="bg-navy-dark text-accent text-[8px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full">
                  Au gymnase
                </span>
                <h4 className="font-display font-black uppercase text-base leading-tight">Entraînements et matchs</h4>
                <p className="text-navy-dark/80 text-xs font-bold">
                  Vous pouvez rencontrer l’équipe du club pendant les entraînements et les matchs.
                </p>
              </div>
            </div>

            <div className="pt-4">
              <h4 className="text-accent font-black uppercase text-[10px] tracking-widest mb-3">Réseaux Sociaux</h4>
              <div className="flex space-x-3">
                <a href={socials.instagram} aria-label="Instagram" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-primary border border-blue-edge flex items-center justify-center text-white hover:bg-accent hover:text-navy-dark transition-all"><Instagram size={18} /></a>
                <a href={socials.facebook} aria-label="Facebook" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-primary border border-blue-edge flex items-center justify-center text-white hover:bg-accent hover:text-navy-dark transition-all"><Facebook size={18} /></a>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div


            className="glass-card p-6 md:p-8 rounded-3xl border border-white/10 relative overflow-hidden"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <FormHoneypot />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label htmlFor="contact-firstName" className="text-[10px] font-black uppercase tracking-wider text-gray-400">Prénom</label>
                  <input
                    type="text"
                    id="contact-firstName" name="firstName" required maxLength={fieldLimits.name} autoComplete="given-name" aria-invalid={Boolean(errors.firstName)} aria-describedby={errors.firstName ? "contact-firstName-error" : undefined}
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className={`w-full bg-navy-dark border ${errors.firstName ? 'border-red-500' : 'border-blue-edge'} rounded-xl px-4 py-2.5 text-base text-white focus:outline-none focus:border-accent transition-colors`}
                  />
                  {errors.firstName && <p id="contact-firstName-error" className="text-red-400 text-[10px] font-bold">{errors.firstName}</p>}
                </div>
                <div className="space-y-1">
                  <label htmlFor="contact-lastName" className="text-[10px] font-black uppercase tracking-wider text-gray-400">Nom</label>
                  <input
                    type="text"
                    id="contact-lastName" name="lastName" required maxLength={fieldLimits.name} autoComplete="family-name" aria-invalid={Boolean(errors.lastName)} aria-describedby={errors.lastName ? "contact-lastName-error" : undefined}
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className={`w-full bg-navy-dark border ${errors.lastName ? 'border-red-500' : 'border-blue-edge'} rounded-xl px-4 py-2.5 text-base text-white focus:outline-none focus:border-accent transition-colors`}
                  />
                  {errors.lastName && <p id="contact-lastName-error" className="text-red-400 text-[10px] font-bold">{errors.lastName}</p>}
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="contact-email" className="text-[10px] font-black uppercase tracking-wider text-gray-400">E-mail</label>
                <input
                  type="email"
                  id="contact-email" name="email" required maxLength={fieldLimits.email} autoComplete="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "contact-email-error" : undefined}
                    value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`w-full bg-navy-dark border ${errors.email ? 'border-red-500' : 'border-blue-edge'} rounded-xl px-4 py-2.5 text-base text-white focus:outline-none focus:border-accent transition-colors`}
                />
                {errors.email && <p id="contact-email-error" className="text-red-400 text-[10px] font-bold">{errors.email}</p>}
              </div>

              <div className="space-y-1">
                <label htmlFor="contact-message" className="text-[10px] font-black uppercase tracking-wider text-gray-400">Message</label>
                <textarea
                  rows={4}
                  id="contact-message" name="message" required maxLength={fieldLimits.message} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "contact-message-error" : undefined}
                    value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className={`w-full bg-navy-dark border ${errors.message ? 'border-red-500' : 'border-blue-edge'} rounded-xl px-4 py-2.5 text-base text-white focus:outline-none focus:border-accent resize-none transition-colors`}
                ></textarea>
                {errors.message && <p id="contact-message-error" className="text-red-400 text-[10px] font-bold">{errors.message}</p>}
              </div>

              {submitStatus === 'error' && (
                <div className="bg-red-500/10 border border-red-500/20 p-3 rounded-xl flex items-center space-x-2 text-red-400">
                  <AlertCircle size={16} />
                  <span className="text-sm font-bold" role="alert">L’envoi a échoué. Réessayez ou écrivez à <a href={`mailto:${email}`} className="underline">{email}</a>.</span>
                </div>
              )}

              <p className="text-sm text-gray-300">Vos coordonnées servent à répondre à votre demande.{' '}
                <Link to="/confidentialite" className="text-accent underline">Politique de confidentialité</Link>
              </p>
              {submitStatus === 'success' && <p role="status" className="text-sm text-green-300 font-bold">Message envoyé au club.</p>}
              {submitStatus === 'email' && <p role="status" className="text-sm">Envoyez le brouillon depuis votre messagerie pour transmettre votre message au club.</p>}
              {submitStatus === 'copy' && <p role="status" className="text-sm">Votre message dépasse la taille d’un brouillon prérempli. Copiez le texte ci-dessus dans votre messagerie avant de l’envoyer.</p>}
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-accent w-full space-x-2 group disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Envoi en cours...</span>
                  </>
                ) : (
                  <>
                    <span>{formId ? "Envoyer le message" : "Ouvrir mon e-mail"}</span>
                    <Send size={16} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

    </div>
  );
}
