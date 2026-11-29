import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import { MODIWEEK, products } from '../data/products';
import { PATHS } from '../routes/paths';

function Modiweek() {
  return (
    <div className="container">
      <Breadcrumbs />
      <h1 className="page-title">Modiweek</h1>
      <div className="grid grid-4">
        {MODIWEEK.map((d) => {
          const p = products.find((x) => x.id === d.productId);
          return (
            <Link key={d.day} to={PATHS.product(d.productId)} className="day-card">
              <div className="product-img"><span className="heart">♡</span></div>
              <strong>{d.day}</strong>
              <span>{p?.name}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default Modiweek;
