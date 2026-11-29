import { NavLink, Outlet } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import { SUSTAINABILITY_PAGES } from '../routes/paths';

function SustainabilityLayout() {
  return (
    <div className="container">
      <Breadcrumbs />
      <nav className="sub-nav">
        {SUSTAINABILITY_PAGES.map((p) => (
          <NavLink key={p.slug} to={p.slug} className={({ isActive }) => (isActive ? 'active' : '')}>
            {p.label}
          </NavLink>
        ))}
      </nav>
      <Outlet />
    </div>
  );
}

export default SustainabilityLayout;
