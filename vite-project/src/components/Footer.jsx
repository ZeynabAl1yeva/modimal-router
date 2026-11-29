import { Link } from 'react-router-dom';
import { FOOTER_COLUMNS } from '../routes/paths';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="club">
          <h3>Join Our Club, Get 15% Off For Your Birthday</h3>
          <form onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Enter Your Email Address" />
            <button aria-label="Subscribe">→</button>
          </form>
          <label className="small">
            <input type="checkbox" /> By Submitting Your Email, You Agree To Receive Advertising Emails From Modimal.
          </label>
        </div>

        {Object.entries(FOOTER_COLUMNS).map(([title, links]) => (
          <div key={title}>
            <h4>{title}</h4>
            {links.map((l) => (
              <Link key={l.label} to={l.to}>{l.label}</Link>
            ))}
          </div>
        ))}
      </div>
      <p className="container copy">© 2023 Modimal. All Rights Reserved.</p>
    </footer>
  );
}

export default Footer;
