import { motion, useReducedMotion } from 'motion/react';
import { useState, useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, ShoppingBag } from 'lucide-react';
import { getAssetPath } from '../../utils/assets';

const links = [
  { name: 'Accueil', path: '/' },
  { name: 'Le club', children: [
    { name: 'Histoire', path: '/histoire' },
    { name: 'Organigramme', path: '/organigramme' },
  ] },
  { name: 'Équipes', path: '/team' },
  { name: 'Matchs & Actus', children: [
    { name: 'Matchs et résultats', path: '/calendar' },
    { name: 'Actualités', path: '/news' },
  ] },
  { name: 'Boutique', path: '/boutique' },
  { name: 'Contact', path: '/contact' },
] as const;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string>();
  const [cartCount, setCartCount] = useState(0);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const groupButton = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  const currentPath = location.pathname.replace(/\/+$/, '') || '/';

  const reduced = useReducedMotion();
  const indicator = <motion.span aria-hidden="true" className="nav-indicator" layoutId="active-link"
    transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }} />;

  function closeMenus() {
    setIsOpen(false);
    setOpenGroup(undefined);
  }

  useEffect(() => {
    const updateCartCount = () => {
      try {
        const cart: unknown = JSON.parse(localStorage.getItem('futsal_drancy_cart') ?? '[]');
        setCartCount(Array.isArray(cart) ? cart.reduce((total, item) =>
          total + (Number.isInteger(item?.quantity) && item.quantity > 0 ? item.quantity : 0), 0) : 0);
      } catch {
        setCartCount(0);
      }
    };
    updateCartCount();
    window.addEventListener('cart-updated', updateCartCount);
    window.addEventListener('storage', updateCartCount);
    return () => {
      window.removeEventListener('cart-updated', updateCartCount);
      window.removeEventListener('storage', updateCartCount);
    };
  }, []);

  useEffect(closeMenus, [location]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 64rem)');
    desktop.addEventListener('change', closeMenus);
    return () => desktop.removeEventListener('change', closeMenus);
  }, []);

  useEffect(() => {
    if (!isOpen && !openGroup) return;
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) closeMenus();
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      if (openGroup) {
        groupButton.current?.focus();
        setOpenGroup(undefined);
        return;
      }
      menuButton.current?.focus();
      closeMenus();
    }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('keydown', escape);
    };
  }, [isOpen, openGroup]);

  return (
    <header ref={header} className={`club-header sticky top-0 ${isOpen ? 'z-[10002]' : 'z-30'}`}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenus();
      }}>
      <nav aria-label="Navigation principale" className="nav-inner">
        <NavLink to="/" end className="nav-brand">
          <img src={getAssetPath('assets/logos/drancy-futsal.png')} alt="" width={64} height={64}
            className="nav-crest shrink-0 object-contain" />
          <span className="nav-brand-text font-display font-bold uppercase">Futsal <span>Drancy</span></span>
        </NavLink>

        <div className="nav-desktop ml-auto hidden items-center lg:flex">
          {links.map((link, index) => 'children' in link ? (
            <div key={link.name} className="relative" onBlur={event => {
              if (!event.currentTarget.contains(event.relatedTarget)) setOpenGroup(undefined);
            }}>
              <button type="button" ref={!isOpen && openGroup === link.name ? groupButton : undefined}
                aria-expanded={openGroup === link.name} aria-controls={`nav-group-${index}`}
                data-current={link.children.some(child => child.path === currentPath)}
                className="nav-item" onClick={() => setOpenGroup(group => group === link.name ? undefined : link.name)}>
                {link.name} <ChevronDown size={16} aria-hidden="true" className="nav-chevron" />
                {link.children.some(child => child.path === currentPath) && indicator}
              </button>
              <div id={`nav-group-${index}`} hidden={openGroup !== link.name}
                className="nav-panel absolute right-0 top-full mt-2 min-w-52">
                {link.children.map(child => <NavLink key={child.path} to={child.path} end onClick={closeMenus} className="nav-subitem">{child.name}</NavLink>)}
              </div>
            </div>
          ) : <NavLink key={link.path} to={link.path} end className="nav-item">{link.name}{link.path === currentPath && indicator}</NavLink>)}
          <NavLink to="/registration" className="nav-join">S’inscrire <span aria-hidden="true">↗</span></NavLink>
        </div>

        <div className={`flex shrink-0 items-center gap-1.5 sm:gap-2 ${cartCount ? '' : 'lg:hidden'}`}>
          {cartCount > 0 && (
            <NavLink to="/boutique?panier=1" aria-label={`Panier (${cartCount} articles)`}
              className="nav-control relative size-11">
              <ShoppingBag size={18} aria-hidden="true" />
              <span className="absolute -top-1 -right-1 bg-accent text-navy-dark text-xs font-bold min-w-4 px-1 rounded-full text-center">{cartCount}</span>
            </NavLink>
          )}
          <button type="button" ref={menuButton} aria-expanded={isOpen} aria-controls="mobile-menu"
            aria-label={isOpen ? 'Fermer le menu' : undefined}
            onClick={() => isOpen ? closeMenus() : setIsOpen(true)}
            className="nav-control nav-menu-toggle min-h-11 gap-2 px-3 text-sm font-bold lg:hidden">
            {isOpen ? 'Fermer' : 'Menu'}
            {isOpen ? <X size={18} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          </button>
        </div>

        <div id="mobile-menu" hidden={!isOpen} className="nav-panel nav-mobile lg:hidden">
          {links.map((link, index) => 'children' in link ? (
            <div key={link.name}>
              <button type="button" ref={isOpen && openGroup === link.name ? groupButton : undefined}
                aria-expanded={openGroup === link.name} aria-controls={`mobile-nav-group-${index}`}
                data-current={link.children.some(child => child.path === currentPath)}
                className="nav-subitem nav-group-toggle"
                onClick={() => setOpenGroup(group => group === link.name ? undefined : link.name)}>
                {link.name} <ChevronDown size={17} aria-hidden="true" className="nav-chevron" />
              </button>
              <div id={`mobile-nav-group-${index}`} hidden={openGroup !== link.name} className="nav-mobile-group">
                {link.children.map(child => <NavLink key={child.path} to={child.path} end onClick={closeMenus}
                  className="nav-subitem">{child.name}</NavLink>)}
              </div>
            </div>
          ) : <NavLink key={link.path} to={link.path} end onClick={closeMenus} className="nav-subitem">{link.name}</NavLink>)}
          <NavLink to="/registration" className="nav-join mobile-join" onClick={closeMenus}>
            <img src={getAssetPath('images/mascotte-hyene.webp')} alt="" width={42} height={63} />
            S’inscrire au club <span aria-hidden="true">↗</span>
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
