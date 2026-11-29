import { Link } from 'react-router-dom';
import { COLORS } from '../data/products';
import { PATHS } from '../routes/paths';

function ProductCard({ product }) {
  const isNew = product.tags.includes('new-in');
  return (
    <article className="product-card">
      <Link to={PATHS.product(product.id)} className="product-img">
        {isNew && <span className="badge">New</span>}
        <span className="heart">♡</span>
      </Link>
      <h3>{product.name}</h3>
      <div className="row">
        <span>{product.subtitle}</span>
        <strong>${product.price}</strong>
      </div>
      <div className="swatches">
        {product.colors.map((c) => (
          <i key={c} style={{ background: COLORS[c] }} title={c} />
        ))}
      </div>
    </article>
  );
}

export default ProductCard;
