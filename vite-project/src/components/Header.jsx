import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import MobileMenu from './MobileMenu';
import { MEGA_MENU, PATHS } from '../routes/paths';

const navClass = ({ isActive }) => (isActive ? 'active' : '');

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    setMegaOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) navigate(`${PATHS.search}?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <header className="site-header">
      <div className="promo-bar">Enjoy Free Shipping On All Orders</div>

      <div className="nav container">
        <button className="icon-btn only-mobile" aria-label="Menu" onClick={() => setMenuOpen((v) => !v)}>
          {menuOpen ? '✕' : '☰'}
        </button>

        <Link to={PATHS.home} className="logo">
          modimal<small>women clothing</small>
        </Link>

        <nav className="nav-links only-desktop">
          <div className="mega-wrap" onMouseEnter={() => setMegaOpen(true)} onMouseLeave={() => setMegaOpen(false)}>
            <NavLink to={PATHS.shop} className={navClass}>Collection</NavLink>
          </div>
          <NavLink to={PATHS.newIn} className={navClass}>New In</NavLink>
          <NavLink to={PATHS.modiweek} className={navClass}>Modiweek</NavLink>
          <NavLink to={PATHS.plusSize} className={navClass}>Plus Size</NavLink>
          <NavLink to={PATHS.sustainability} className={navClass}>Sustainability</NavLink>
        </nav>

        <div className="icons">
          <button className="icon-btn" aria-label="Search" onClick={() => setSearchOpen((v) => !v)}>⌕</button>
          <Link to={PATHS.login} className="icon-btn only-desktop" aria-label="Account">♙</Link>
          <NavLink to={PATHS.wishlist} className="icon-btn" aria-label="Wishlist">♡</NavLink>
          <NavLink to={PATHS.cart} className="icon-btn" aria-label="Cart">▢</NavLink>
        </div>
      </div>

      {searchOpen && (
        <form className="search-bar container" onSubmit={handleSearch}>
          <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search" />
        </form>
      )}

      {megaOpen && (
        <div className="mega only-desktop" onMouseEnter={() => setMegaOpen(true)} onMouseLeave={() => setMegaOpen(false)}>
          <div className="container mega-inner">
            {Object.entries(MEGA_MENU).map(([title, links]) => (
              <div key={title}>
                <h4>{title}</h4>
                {links.map((l) => (
                  <Link key={l.label} to={l.to}>{l.label}</Link>
                ))}
              </div>
            ))}
            <Link to="/shop/tops-blouses" className="mega-tile">Blouses</Link>
            <Link to={PATHS.plusSize} className="mega-tile">Plus Size</Link>
          </div>
        </div>
      )}

      {menuOpen && <MobileMenu />}
    </header>
  );
}

export default Header;