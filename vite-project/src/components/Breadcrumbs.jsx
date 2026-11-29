import { Link, matchPath, useLocation } from 'react-router-dom';
import { SEGMENT_LABELS, PATHS } from '../routes/paths';
import { products } from '../data/products';

function Breadcrumbs() {
  const { pathname } = useLocation();
  let crumbs;

  const productMatch = matchPath('/product/:id', pathname);
  if (productMatch) {
    const product = products.find((p) => p.id === Number(productMatch.params.id));
    crumbs = [
      { label: 'Shop All', to: PATHS.shop },
      { label: product ? `${product.name}` : 'Product' },
    ];
  } else {
    const parts = pathname.split('/').filter(Boolean);
    crumbs = parts.map((seg, i) => ({
      label: SEGMENT_LABELS[seg] ?? seg,
      to: '/' + parts.slice(0, i + 1).join('/'),
    }));
  }

  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <Link to={PATHS.home} className="green">Home</Link>
      {crumbs.map((c, i) => (
        <span key={i}>
          <span className="sep">/</span>
          {i === crumbs.length - 1 || !c.to ? <span className="current">{c.label}</span> : <Link to={c.to}>{c.label}</Link>}
        </span>
      ))}
    </nav>
  );
}

export default Breadcrumbs;
