import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="not-found container">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>The requested page does not exist.</p>
      <Link to="/" className="btn-green">Back to Home</Link>
    </section>
  );
}

export default NotFound;
