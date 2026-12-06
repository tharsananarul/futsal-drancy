import { useState, useEffect, useRef, type FormEvent } from 'react';
import { ShoppingBag, X, Plus, Minus, Trash2, CheckCircle2, Loader2 } from 'lucide-react';
import { CLUB_DATA } from '../data/clubData';

interface CartItem {
  id: number;
  name: string;
  price: string;
  category: string;
  image: string;
  size?: string;
  quantity: number;
}

import { Link, useLocation } from 'react-router-dom';
import { fieldLimits, isEmail, isPhone, submitForm } from '../utils/forms';
import FormHoneypot from '../components/ui/FormHoneypot';
const formId = import.meta.env.VITE_FORMSPREE_SHOP_ID?.trim();
const sizes = ['XS', 'S', 'M', 'L', 'XL'];

export default function Boutique() {
  const { products, contact } = CLUB_DATA;
  const pending = useRef(false);
  const { search, key: navigationKey } = useLocation();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedSizes, setSelectedSizes] = useState<Record<number, string>>({});
  const [sizeErrors, setSizeErrors] = useState<Record<number, boolean>>({});
  const [showCheckout, setShowCheckout] = useState(false);

  const [checkoutForm, setCheckoutForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error' | 'email' | 'copy'>('idle');

  useEffect(() => {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem('futsal_drancy_cart') ?? '[]');
      if (!Array.isArray(stored)) return;
      const restored = stored.flatMap((item: Partial<CartItem> | null) => {
        if (!item || typeof item.quantity !== 'number' || !Number.isInteger(item.quantity) || item.quantity < 1) return [];
        const product = products.find(candidate => candidate.id === item.id);
        if (!product) return [];
        const needsSize = product.category === 'Tenues' || product.category === 'Lifestyle';
        if (needsSize && !sizes.includes(item.size ?? '')) return [];
        return [{ ...product, size: needsSize ? item.size : undefined, quantity: Math.min(item.quantity, 99) }];
      });
      setCart(restored);
    } catch {
      // Keep the cart empty if storage is unavailable or invalid.
    }
  }, [products]);

  useEffect(() => {
    if (new URLSearchParams(search).get('panier') === '1') setIsCartOpen(true);
  }, [search, navigationKey]);

  const reservationSent = submitStatus === 'success';
  useEffect(() => {
    if (!isCartOpen && !reservationSent) return;
    const trigger = document.activeElement as HTMLElement | null;
    const dialog = document.getElementById(reservationSent ? 'reservation-confirmation' : 'shop-cart');
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog?.querySelector<HTMLButtonElement>('button')?.focus();
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        if (reservationSent) setSubmitStatus('idle');
        setIsCartOpen(false);
        setShowCheckout(false);
      }
      if (event.key !== 'Tab' || !dialog) return;
      const controls = Array.from(dialog.querySelectorAll<HTMLElement>('button:not(:disabled), input:not([tabindex="-1"]), a[href], textarea')).filter(el => el.getClientRects().length);
      const target = event.shiftKey ? controls.at(-1) : controls[0];
      if (document.activeElement === (event.shiftKey ? controls[0] : controls.at(-1)) && target) {
        event.preventDefault();
        target.focus();
      }
    }
    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKey);
      trigger?.focus();
    };
  }, [isCartOpen, reservationSent]);

  const saveCart = (newCart: CartItem[]) => {
    setCart(newCart);
    try {
      if (newCart.length) localStorage.setItem('futsal_drancy_cart', JSON.stringify(newCart));
      else localStorage.removeItem('futsal_drancy_cart');
    } catch {
      // The cart stays usable in this tab when storage is disabled.
    }
    window.dispatchEvent(new Event('cart-updated'));
  };

  const handleSizeSelect = (productId: number, size: string) => {
    setSelectedSizes(prev => ({ ...prev, [productId]: size }));
    setSizeErrors(prev => ({ ...prev, [productId]: false }));
  };

  const handleAddToCart = (product: typeof products[0]) => {
    const requiresSize = product.category === 'Tenues' || product.category === 'Lifestyle';
    const selectedSize = selectedSizes[product.id];

    if (requiresSize && !selectedSize) {
      setSizeErrors(prev => ({ ...prev, [product.id]: true }));
      return;
    }

    const existingItemIdx = cart.findIndex(item =>
      item.id === product.id && (!requiresSize || item.size === selectedSize)
    );

    const updatedCart = [...cart];
    if (existingItemIdx > -1) {
      const item = updatedCart[existingItemIdx];
      updatedCart[existingItemIdx] = { ...item, quantity: Math.min(item.quantity + 1, 99) };
    } else {
      updatedCart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        category: product.category,
        image: product.image,
        size: requiresSize ? selectedSize : undefined,
        quantity: 1
      });
    }

    saveCart(updatedCart);
    setIsCartOpen(true);
  };

  const updateQuantity = (id: number, size: string | undefined, delta: number) => {
    const updatedCart = cart.map(item => {
      if (item.id === id && item.size === size) {
        const newQty = Math.min(item.quantity + delta, 99);
        return newQty > 0 ? { ...item, quantity: newQty } : null;
      }
      return item;
    }).filter(Boolean) as CartItem[];

    saveCart(updatedCart);
  };

  const removeItem = (id: number, size: string | undefined) => {
    const updatedCart = cart.filter(item => !(item.id === id && item.size === size));
    saveCart(updatedCart);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => {
      const priceNum = parseInt(item.price.replace('€', ''), 10);
      return total + (priceNum * item.quantity);
    }, 0);
  };

  const validateForm = (form: HTMLFormElement) => {
    const errors: Record<string, string> = {};
    if (!checkoutForm.firstName.trim() || checkoutForm.firstName.length > fieldLimits.name) errors.firstName = 'Le prénom est requis';
    if (!checkoutForm.lastName.trim() || checkoutForm.lastName.length > fieldLimits.name) errors.lastName = 'Le nom est requis';
    if (!checkoutForm.email.trim()) {
      errors.email = "L'adresse e-mail est requise";
    } else if (!isEmail(checkoutForm.email)) {
      errors.email = "L'adresse e-mail n'est pas valide";
    }
    if (!checkoutForm.phone.trim()) {
      errors.phone = 'Le numéro de téléphone est requis';
    } else if (!isPhone(checkoutForm.phone.trim())) {
      errors.phone = 'Numéro de téléphone invalide';
    }

    setFormErrors(errors);
    const firstInvalid = Object.keys(errors)[0];
    if (firstInvalid) (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
    return !firstInvalid;
  };

  const reservationBody = () => {
    const orderItems = cart.map(item =>
      `- ${item.quantity} × ${item.name}${item.size ? ` (${item.size})` : ''} — ${item.price}`
    ).join('\n');
    return [
      `Nom : ${checkoutForm.firstName.trim()} ${checkoutForm.lastName.trim()}`,
      `E-mail : ${checkoutForm.email.trim()}`,
      `Téléphone : ${checkoutForm.phone.trim()}`,
      '',
      orderItems,
      '',
      `Total au retrait : ${getCartTotal()} €`,
    ].join('\n');
  };

  const handleCheckoutSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (pending.current || cart.length === 0 || !validateForm(form)) return;

    pending.current = true;
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const body = reservationBody();
      const result = await submitForm(formId, {
        name: `${checkoutForm.firstName.trim()} ${checkoutForm.lastName.trim()}`,
        email: checkoutForm.email.trim(),
        phone: checkoutForm.phone.trim(),
        message: body,
      }, form, { address: contact.email, subject: 'Réservation boutique Futsal Drancy', body });
      setSubmitStatus(result);
      if (result === 'success') {
        saveCart([]);
        setCheckoutForm({ firstName: '', lastName: '', email: '', phone: '' });
      }
    } catch {
      setSubmitStatus('error');
    } finally {
      pending.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-navy-dark">

      <div className="section-container relative">
        <div
          className="text-center space-y-3 mb-12 mx-auto max-w-2xl"
        >
          <h1 className="text-fluid-h1 text-white font-display font-black uppercase tracking-tight">
            Boutique <span className="text-accent">du club</span>
          </h1>
          <p className="text-gray-400 text-fluid-body max-w-md mx-auto font-medium">
            Réservez vos tenues et accessoires, puis retirez-les au gymnase.
          </p>
        </div>

        <div className="mb-6 flex justify-end">
          <button
            onClick={() => setIsCartOpen(true)}
            className="bg-navy-dark hover:bg-black text-accent font-black px-6 py-3 rounded-full text-xs uppercase tracking-widest transition-all shrink-0 cursor-pointer flex items-center space-x-2 shadow-lg"
          >
            <ShoppingBag size={16} />
            <span>Mon Panier ({cart.reduce((total, item) => total + item.quantity, 0)})</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {products.map(product => {
            const requiresSize = product.category === 'Tenues' || product.category === 'Lifestyle';
            const selectedSize = selectedSizes[product.id];
            const hasSizeError = sizeErrors[product.id];

            return (
              <div
                key={product.id}
                className="group flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[3/2] overflow-hidden rounded-2xl mb-4 bg-primary border border-blue-edge">
                    <img
                      src={product.image}
                      alt={product.name} loading="lazy" decoding="async"
                      className="w-full h-full object-cover"
                    />

                  </div>

                  <div className="space-y-3 px-1">
                    <p className="text-sm text-blue-copy">Aperçu à valider</p>
                    <div className="flex justify-between items-start gap-1">
                      <span className="text-accent font-black text-xs uppercase tracking-widest">{product.category}</span>
                      <span className="text-white font-display font-black text-xs md:text-base">{product.price}</span>
                    </div>
                    <h3 className="text-lg md:text-xl text-white font-display font-black uppercase leading-tight break-words">{product.name}</h3>
                  </div>
                </div>

                <div className="mt-4 px-1 space-y-3">
                  {requiresSize && (
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center">
                        <span className="text-xs uppercase font-black text-gray-300 tracking-wider">Taille obligatoire</span>
                        {selectedSize && <span className="text-xs uppercase font-black text-accent">{selectedSize}</span>}
                      </div>
                      <div className="flex gap-1.5">
                        {sizes.map((size) => (
                          <button
                            key={size} type="button" aria-label={`Taille ${size}`} aria-pressed={selectedSize === size}
                            onClick={() => handleSizeSelect(product.id, size)}
                            className={`flex-grow min-h-11 rounded text-sm font-black transition-all border ${
                              selectedSize === size
                                ? 'bg-accent border-accent text-navy-dark'
                                : 'bg-primary border-blue-edge text-white hover:border-accent'
                            }`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                      {hasSizeError && (
                        <p className="text-red-400 text-xs uppercase font-black tracking-wider">Veuillez sélectionner une taille</p>
                      )}
                    </div>
                  )}

                  <button
                    onClick={() => handleAddToCart(product)}
                    className="w-full min-h-11 bg-primary border border-blue-edge hover:bg-accent hover:text-navy-dark hover:border-accent text-white font-semibold px-2 py-2 rounded-xl text-sm transition-colors"
                  >
                    Ajouter au panier
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div


          className="mt-10 rounded-2xl border border-blue-edge bg-primary p-5 text-center md:mt-16 md:p-10 md:text-left"
        >
          <div className="space-y-4">
            <h2>Click & Collect au club</h2>
            <p className="text-gray-300 uppercase text-xs tracking-widest font-medium">Réservez vos articles ci-dessus et venez les récupérer au gymnase lors des entraînements.</p>
          </div>
        </div>
      </div>

        {isCartOpen && !reservationSent && (
          <>
            <div
              onClick={() => {
                if (!showCheckout) setIsCartOpen(false);
              }}
              className="fixed inset-0 bg-black/80 z-[99998]"
            />

            <div
              id="shop-cart" role="dialog" aria-modal="true" aria-labelledby="cart-title"
              className="fixed top-0 right-0 h-dvh w-full sm:w-[450px] bg-navy-dark border border-white/10 z-[99999] shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b border-white/5 flex justify-between items-center">
                <div className="flex items-center space-x-3">
                  <ShoppingBag className="text-accent" size={20} />
                  <h3 id="cart-title" className="text-lg text-white font-display font-black uppercase tracking-wider">Mon panier</h3>
                </div>
                <button type="button" aria-label="Fermer le panier"
                  onClick={() => {
                    setIsCartOpen(false);
                    setShowCheckout(false);
                  }}
                  className="text-white/60 hover:text-white p-2"
                >
                  <X size={20} />
                </button>
              </div>

              {/* HIGH CONTRAST VISUAL ALERT */}
              <div className="mx-6 mt-4 p-4 rounded-2xl bg-amber-500/20 border-2 border-amber-400/80 text-amber-200 flex items-center gap-3">
                <p className="text-xs font-black uppercase tracking-wide leading-snug text-amber-300"> Retrait et paiement au club uniquement. Aucune livraison n'est effectuée.
                </p>
              </div>

              {!showCheckout ? (
                <>
                  <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {cart.length === 0 ? (
                      <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                        <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-gray-300">
                          <ShoppingBag size={28} />
                        </div>
                        <div>
                          <p className="text-white font-black uppercase text-sm">Votre panier est vide</p>
                          <p className="text-gray-300 text-xs uppercase tracking-widest mt-1">Ajoutez des articles de la boutique</p>
                        </div>
                      </div>
                    ) : (
                      cart.map((item, idx) => (
                        <div key={`${item.id}-${item.size}`} className="flex space-x-4 border-b border-white/5 pb-4">
                          <div className="w-20 h-20 bg-primary rounded-xl overflow-hidden border border-blue-edge shrink-0">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-grow space-y-2">
                            <div className="flex justify-between items-start">
                              <div>
                                <h4 className="text-white font-display font-black text-sm uppercase leading-tight">{item.name}</h4>
                                <span className="text-xs text-accent font-black uppercase tracking-wider">
                                  {item.category} {item.size && `| Taille : ${item.size}`}
                                </span>
                              </div>
                              <button
                                type="button" aria-label={`Retirer ${item.name}`} onClick={() => removeItem(item.id, item.size)}
                                className="text-gray-300 hover:text-red-500 transition-colors"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                            <div className="flex justify-between items-center">
                              <div className="flex items-center space-x-1.5 bg-primary border border-blue-edge rounded-lg px-2 py-1">
                                <button
                                  type="button" aria-label="Diminuer la quantité" onClick={() => updateQuantity(item.id, item.size, -1)}
                                  className="text-white/60 hover:text-white"
                                >
                                  <Minus size={12} />
                                </button>
                                <span className="text-white font-black text-xs px-2">{item.quantity}</span>
                                <button
                                  type="button" aria-label="Augmenter la quantité" onClick={() => updateQuantity(item.id, item.size, 1)}
                                  className="text-white/60 hover:text-white"
                                >
                                  <Plus size={12} />
                                </button>
                              </div>
                              <span className="text-white font-display font-black text-sm">{item.price}</span>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  {cart.length > 0 && (
                    <div className="p-6 border-t border-blue-edge bg-primary space-y-4">
                      <div className="flex justify-between items-center text-white">
                        <span className="text-xs uppercase font-black tracking-widest text-gray-300">Total de la commande</span>
                        <span className="text-2xl font-display font-black text-accent">{getCartTotal()}€</span>
                      </div>
                      <button
                        onClick={() => setShowCheckout(true)}
                        className="btn-accent w-full py-4 text-xs font-black uppercase tracking-widest flex items-center justify-center space-x-2"
                      >
                        <span>Passer à la réservation</span>
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <form onSubmit={handleCheckoutSubmit} noValidate className="flex-1 min-h-0 flex flex-col overflow-y-auto">
                  <FormHoneypot />
                  <div className="grow px-4 py-5 sm:p-6 space-y-6">
                    <div className="space-y-1">
                      <h4 className="text-white font-display font-black uppercase text-sm">Informations de réservation</h4>
                      <p className="text-xs uppercase font-bold tracking-widest text-gray-300">Vos coordonnées servent à organiser le retrait.</p>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-1">
                        <label htmlFor="shop-firstName" className="text-xs uppercase font-black tracking-wider text-gray-300">Prénom</label>
                        <input
                          type="text"
                          id="shop-firstName" name="firstName" required maxLength={fieldLimits.name} autoComplete="given-name" aria-invalid={Boolean(formErrors.firstName)} aria-describedby={formErrors.firstName ? "shop-firstName-error" : undefined}
                    value={checkoutForm.firstName}
                          onChange={(e) => setCheckoutForm({ ...checkoutForm, firstName: e.target.value })}
                          className={`w-full bg-primary border ${formErrors.firstName ? 'border-red-500' : 'border-blue-edge'} rounded-xl px-4 py-3 focus:outline-none focus:border-accent text-white text-base`}
                        />
                        {formErrors.firstName && <p id="shop-firstName-error" className="text-red-400 text-xs uppercase font-black tracking-wider">{formErrors.firstName}</p>}
                      </div>

                      <div className="space-y-1">
                        <label htmlFor="shop-lastName" className="text-xs uppercase font-black tracking-wider text-gray-300">Nom</label>
                        <input
                          type="text"
                          id="shop-lastName" name="lastName" required maxLength={fieldLimits.name} autoComplete="family-name" aria-invalid={Boolean(formErrors.lastName)} aria-describedby={formErrors.lastName ? "shop-lastName-error" : undefined}
                    value={checkoutForm.lastName}
                          onChange={(e) => setCheckoutForm({ ...checkoutForm, lastName: e.target.value })}
                          className={`w-full bg-primary border ${formErrors.lastName ? 'border-red-500' : 'border-blue-edge'} rounded-xl px-4 py-3 focus:outline-none focus:border-accent text-white text-base`}
                        />
                        {formErrors.lastName && <p id="shop-lastName-error" className="text-red-400 text-xs uppercase font-black tracking-wider">{formErrors.lastName}</p>}
                      </div>

                      <div className="space-y-1">
                        <label htmlFor="shop-phone" className="text-xs uppercase font-black tracking-wider text-gray-300">Téléphone</label>
                        <input
                          type="tel"
                          placeholder="Ex. 06 12 34 56 78"
                          id="shop-phone" name="phone" required maxLength={fieldLimits.phone} autoComplete="tel" aria-invalid={Boolean(formErrors.phone)} aria-describedby={formErrors.phone ? "shop-phone-error" : undefined}
                    value={checkoutForm.phone}
                          onChange={(e) => setCheckoutForm({ ...checkoutForm, phone: e.target.value })}
                          className={`w-full bg-primary border ${formErrors.phone ? 'border-red-500' : 'border-blue-edge'} rounded-xl px-4 py-3 focus:outline-none focus:border-accent text-white text-base`}
                        />
                        {formErrors.phone && <p id="shop-phone-error" className="text-red-400 text-xs uppercase font-black tracking-wider">{formErrors.phone}</p>}
                      </div>

                      <div className="space-y-1">
                        <label htmlFor="shop-email" className="text-xs uppercase font-black tracking-wider text-gray-300">E-mail</label>
                        <input
                          type="email"
                          id="shop-email" name="email" required maxLength={fieldLimits.email} autoComplete="email" aria-invalid={Boolean(formErrors.email)} aria-describedby={formErrors.email ? "shop-email-error" : undefined}
                    value={checkoutForm.email}
                          onChange={(e) => setCheckoutForm({ ...checkoutForm, email: e.target.value })}
                          className={`w-full bg-primary border ${formErrors.email ? 'border-red-500' : 'border-blue-edge'} rounded-xl px-4 py-3 focus:outline-none focus:border-accent text-white text-base`}
                        />
                        {formErrors.email && <p id="shop-email-error" className="text-red-400 text-xs uppercase font-black tracking-wider">{formErrors.email}</p>}
                      </div>
                    </div>

                    <div className="bg-primary p-4 rounded-xl border border-blue-edge space-y-2">
                      <h5 className="text-xs text-accent uppercase font-black tracking-widest">Résumé de réservation</h5>
                      <div className="max-h-32 overflow-y-auto space-y-1 text-xs text-white/60">
                        {cart.map(item => (
                          <div key={`${item.id}-${item.size}`} className="flex justify-between">
                            <span>{item.quantity}x {item.name} {item.size && `(${item.size})`}</span>
                            <span className="font-black">{item.price}</span>
                          </div>
                        ))}
                      </div>
                      <div className="border-t border-white/5 pt-2 flex justify-between text-white font-black text-sm">
                        <span>Total à régler</span>
                        <span className="text-accent">{getCartTotal()}€</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 border-t border-blue-edge bg-primary space-y-4">
                    {submitStatus === 'error' && <p role="alert" className="text-sm text-red-300">La réservation n’a pas été envoyée. Réessayez ou écrivez à <a href={`mailto:${contact.email}`} className="underline">{contact.email}</a>.</p>}
                    {submitStatus === 'email' && <p role="status" className="text-sm">Envoyez le brouillon depuis votre messagerie pour transmettre la demande au club.</p>}
                    {submitStatus === 'copy' && (
                      <label className="block text-sm" role="status">Copiez ce récapitulatif dans votre e-mail avant de l’envoyer.
                        <textarea className="mt-1 w-full rounded border border-white/30 p-2" value={reservationBody()} readOnly rows={3} />
                      </label>
                    )}
                    <p className="text-xs text-gray-300">
                      <Link to="/conditions-generales" className="text-accent underline">Conditions de réservation</Link>
                      <span className="mx-1">/</span><Link to="/confidentialite" className="text-accent underline">Confidentialité</Link>
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-accent w-full py-4 text-xs font-black uppercase tracking-widest flex items-center justify-center space-x-2 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          <span>Validation...</span>
                        </>
                      ) : (
                        <>
                          <span>{formId ? "Envoyer la réservation" : "Préparer l’e-mail de réservation"}</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowCheckout(false)}
                      className="w-full text-gray-300 hover:text-white uppercase font-black text-xs tracking-widest py-2"
                    >
                      Retour au panier
                    </button>
                  </div>
                </form>
              )}
            </div>
          </>
        )}

        {submitStatus === 'success' && (
          <div
            id="reservation-confirmation" role="dialog" aria-modal="true" aria-labelledby="reservation-title"
            className="fixed inset-0 bg-navy-dark/95 z-[999999] flex items-center justify-center p-6"
          >
            <div
              className="bg-navy-dark border border-accent/20 p-10 md:p-12 rounded-[2.5rem] max-w-lg w-full text-center space-y-6 shadow-2xl relative"
            >
              <div className="w-20 h-20 bg-accent/10 text-accent rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 size={40} />
              </div>
              <div className="space-y-4">
                <h3 id="reservation-title" className="text-2xl text-white font-display font-black uppercase tracking-tight">Demande de réservation envoyée</h3>

                <div className="bg-accent/5 border border-accent/10 p-6 rounded-2xl text-left space-y-3">
                  <h4 className="text-accent font-black uppercase text-xs tracking-wider"> Retrait au gymnase</h4>
                  <p className="text-white text-xs md:text-sm font-bold leading-relaxed">
                    Aucune livraison n'est effectuée à domicile.
                  </p>
                  <p className="text-gray-400 text-xs md:text-sm font-medium leading-relaxed">
                    Le paiement et le retrait de votre commande se feront directement au gymnase lors des créneaux d'entraînement du club.
                  </p>
                </div>

                <p className="text-gray-300 text-xs uppercase font-bold tracking-widest leading-relaxed">
                  Un email récapitulatif a été envoyé au club. Le club vous indiquera quand récupérer vos articles.
                </p>
              </div>
              <button
                onClick={() => {
                  setSubmitStatus('idle');
                  setIsCartOpen(false);
                  setShowCheckout(false);
                }}
                className="btn-accent w-full py-4 uppercase text-xs tracking-widest font-black"
              >
                Fermer
              </button>
            </div>
          </div>
        )}
    </div>
  );
}
