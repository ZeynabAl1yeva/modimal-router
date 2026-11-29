import { Link, useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/');
  };

  return (
    <section className="auth container">
      <h1>Log In</h1>
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />
        <p className="center">No Account? <Link to="/register" className="green">Create Account</Link></p>
        <button type="submit" className="btn-green">Log In</button>
      </form>
    </section>
  );
}

export default Login;
