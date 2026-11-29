import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES, PATHS, SUSTAINABILITY_PAGES, categoryPath } from '../routes/paths';

function Accordion({ title, links }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="acc">
      <button className="acc-head" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        <span>{title}</span>
        <span>{open ? '⌃' : '⌄'}</span>
      </button>
      {open && (
        <div className="acc-body">
          {links.map((l) => (
            <Link key={l.label} to={l.to}>{l.label}</Link>
          ))}
        </div>
      )}
    </div>
  );
}

function MobileMenu() {
  const shopLinks = (base) => [
    { label: 'Shop All', to: base },
    ...CATEGORIES.map((c) => ({ label: c.label, to: categoryPath(c.slug, base) })),
  ];

  return (
    <div className="mobile-menu">
      <Accordion title="Collection" links={shopLinks(PATHS.shop)} />
      <Accordion title="New In" links={shopLinks(PATHS.newIn)} />
      <div className="acc">
        <Link to={PATHS.modiweek} className="acc-head">Modiweek</Link>
      </div>
      <Accordion title="Plus Size" links={shopLinks(PATHS.plusSize)} />
      <Accordion
        title="Sustainability"
        links={SUSTAINABILITY_PAGES.map((p) => ({ label: p.label, to: `${PATHS.sustainability}/${p.slug}` }))}
      />
      <div className="auth-btns">
        <Link to={PATHS.login}>Log In</Link>
        <Link to={PATHS.register}>Create Account</Link>
      </div>
    </div>
  );
}

export default MobileMenu;
