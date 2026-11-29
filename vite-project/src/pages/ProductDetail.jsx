import { Link, useNavigate, useParams } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import NotFound from './NotFound';
import { COLORS, products } from '../data/products';

function ProductDetail() {
  const { id } = useParams();                       
  const navigate = useNavigate();
  const product = products.find((p) => p.id === Number(id));

  if (!product) return <NotFound />;                

  return (
    <div className="container">
      <Breadcrumbs />
      <button className="link-btn" onClick={() => navigate(-1)}>← Back</button>
      <div className="detail">
        <div className="product-img big" />
        <div>
          <h1>{product.name}</h1>
          <p>{product.subtitle}</p>
          <p className="price">${product.price}</p>
          <div className="swatches">
            {product.colors.map((c) => <i key={c} style={{ background: COLORS[c] }} />)}
          </div>
          <button className="btn-green" onClick={() => navigate('/cart')}>Add To Cart</button>
          <p><Link to={`/shop/${product.category}`}>More like this</Link></p>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
