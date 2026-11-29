import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

function Search() {
  const [searchParams] = useSearchParams();
  const q = (searchParams.get('q') ?? '').toLowerCase();
  const results = products.filter((p) => `${p.name} ${p.subtitle}`.toLowerCase().includes(q));

  return (
    <div className="container">
      <h1 className="page-title">Results for “{searchParams.get('q')}”</h1>
      {results.length === 0 ? <p>No products found.</p> : (
        <div className="grid grid-4">{results.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      )}
    </div>
  );
}

export default Search;
