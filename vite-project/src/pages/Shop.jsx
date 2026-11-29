import { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import ProductCard from '../components/ProductCard';
import { COLORS, products } from '../data/products';
import { SEGMENT_LABELS } from '../routes/paths';

function Shop({ tag }) {
  const { category } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [filterOpen, setFilterOpen] = useState(false);

  const color = searchParams.get('color');
  const sort = searchParams.get('sort') ?? 'featured';

  let list = products.filter((p) => {
    if (tag && !p.tags.includes(tag)) return false;
    if (category && p.category !== category && !p.tags.includes(category)) return false;
    if (color && !p.colors.includes(color)) return false;
    return true;
  });
  if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);

  const title = SEGMENT_LABELS[category] ?? SEGMENT_LABELS[tag] ?? 'Shop All';

  const setParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    value ? next.set(key, value) : next.delete(key);
    setSearchParams(next);
  };

  return (
    <div className="container">
      <Breadcrumbs />
      <h1 className="page-title">{title}</h1>

      <div className="filter-bar">
        <button onClick={() => setFilterOpen((v) => !v)}>☰ Filter</button>
      </div>

      {filterOpen && (
        <div className="filter-panel">
          <div>
            <strong>Color</strong>
            <div className="swatches">
              {Object.entries(COLORS).map(([name, hex]) => (
                <i key={name} title={name} style={{ background: hex, outline: color === name ? '2px solid #5b6f5a' : 'none' }}
                   onClick={() => setParam('color', color === name ? null : name)} />
              ))}
            </div>
          </div>
          <div>
            <strong>Sort</strong>
            <select value={sort} onChange={(e) => setParam('sort', e.target.value)}>
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      )}

      {list.length === 0 ? (
        <p>No products found. <Link to="/shop">Shop All</Link></p>
      ) : (
        <div className="grid grid-4">
          {list.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}

export default Shop;
