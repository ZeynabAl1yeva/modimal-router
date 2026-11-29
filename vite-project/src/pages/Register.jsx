import { Link, useNavigate } from 'react-router-dom';

function Register() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/');            
  };

  return (
    <section className="auth container">
      <h1>Create Account</h1>
      <form onSubmit={handleSubmit}>
        <input placeholder="First Name" required />
        <input placeholder="Last Name" required />
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />
        <p className="center">Already Have An Account? <Link to="/login" className="green">Log In</Link></p>
        <p className="center">Or</p>
        <div className="social-login"><span>●</span><span>G</span><span>f</span></div>
        <button type="submit" className="btn-green">Register Now</button>
        <small className="center">
          By Clicking Register Now, you Agree To{' '}
          <Link to="/terms-and-conditions" className="green">Terms &amp; Conditions</Link> And{' '}
          <Link to="/privacy-policy" className="green">Privacy Policy</Link>.
        </small>
      </form>
    </section>
  );
}

export default Register;
