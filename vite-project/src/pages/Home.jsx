import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products, MODIWEEK } from '../data/products';
import { PATHS, categoryPath } from '../routes/paths';

const TILES = [
  { label: 'Boluses', to: categoryPath('tops-blouses') },
  { label: 'Pants', to: categoryPath('pants') },
  { label: 'Dresses', to: categoryPath('dresses-jumpsuits') },
  { label: 'Outwear', to: categoryPath('jackets-outerwear') },
];

function Home() {
  const bestSellers = products.filter((p) => p.tags.includes('best-seller'));

  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>Elegance In Simplicity,<br />Earth’s Harmony</h1>
          <Link to={PATHS.newIn} className="btn-white">New In</Link>
        </div>
      </section>

      <section className="container section">
        <div className="row">
          <h2>Best Sellers</h2>
          <Link to={categoryPath('best-seller')} className="muted">View All</Link>
        </div>
        <div className="grid grid-3">
          {bestSellers.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="container section">
        <h2>Collection</h2>
        <div className="tiles">
          {TILES.map((t) => (
            <Link key={t.label} to={t.to} className="tile">
              <span className="btn-white">{t.label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="row">
          <h2>Modiweek</h2>
          <Link to={PATHS.modiweek} className="muted">View All</Link>
        </div>
        <div className="scroller">
          {MODIWEEK.map((d) => (
            <Link key={d.day} to={PATHS.product(d.productId)} className="day-card">
              <div className="product-img"><span className="heart">♡</span></div>
              <strong>{d.day}</strong>
            </Link>
          ))}
        </div>
      </section>

      <section className="eco">
        <div className="container">
          <p>Stylish Sustainability In Clothing Promotes Eco-Friendly Choices For A Greater Future</p>
          <Link to={PATHS.sustainability} className="btn-white">Sustainability</Link>
        </div>
      </section>

      <section className="container section">
        <h2>Follow Us @Modimal</h2>
        <div className="social-grid">
          {[1, 2, 3, 4, 5].map((n) => <div key={n} className="social-cell" />)}
        </div>
      </section>
    </>
  );
}

export default Home;
