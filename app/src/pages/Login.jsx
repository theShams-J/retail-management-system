import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AppConfig from '../config/AppConfig';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    if (e) e.preventDefault();
    setError("");
    submitLogin();
  }

  const submitLogin = async () => {
    try {
      const res = await fetch(`${AppConfig.apiUrl}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      if (data.status === 'success') {
        // Save token and user to localStorage
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        navigate('/home');
      } else {
        setError(data.message || "Invalid email or password.");
      }
    } catch (err) {
      console.error('Error:', err.message);
      setError("Server connection failed. Please try again.");
    }
  };

  const styles = {
    background: {
      backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      minHeight: '100vh',
      width: '100%',
      display: 'flex',
      margin: '0',
      padding: '0',
      alignItems: 'center',
      overflowX: 'hidden',
      justifyContent: 'center'
    },
    glassCard: {
      background: 'rgba(255, 255, 255, 0.85)',
      backdropFilter: 'blur(10px)',
      borderRadius: '20px',
      padding: '40px',
      boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      width: '100%',
      maxWidth: '450px',
      minHeight: '500px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center'
    },
    input: {
      background: 'rgba(255, 255, 255, 0.9)',
      borderRadius: '10px',
      border: '1px solid #ddd',
      marginBottom: '15px'
    },
    accessButton: {
      background: '#4a7c2c',
      border: 'none',
      borderRadius: '10px',
      padding: '12px',
      fontSize: '1.1rem',
      fontWeight: 'bold',
      color: 'white',
      transition: '0.3s'
    }
  };

  return (
    <main style={styles.background}>
      <div style={styles.glassCard}>
        <div className="text-center mb-4">
          <h2 style={{ color: '#2d4a1e', fontWeight: '800' }}>FreshMart ERP</h2>
          <div className="d-flex justify-content-between align-items-baseline mt-4">
            <h4 style={{ color: '#4a7c2c', margin: 0 }}>Sign In</h4>
            <small className="text-muted">New? <a href="#" style={{ color: '#4a7c2c', fontWeight: 'bold' }}>Create account</a></small>
          </div>
        </div>

        {error && (
          <div className="alert alert-danger py-2 small text-center mb-3" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="fw-bold small">Email</label>
            <input
              style={styles.input}
              className="form-control"
              type="email"
              placeholder="Email Address"
              onChange={e => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>
          <div className="mb-3">
            <label className="fw-bold small">Password</label>
            <input
              style={styles.input}
              className="form-control"
              type="password"
              placeholder="Enter password"
              onChange={e => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>

          <div className="d-flex justify-content-between align-items-center mb-4">
            <div className="form-check">
              <input className="form-check-input" type="checkbox" id="keepLogged" defaultChecked />
              <label className="form-check-label small" htmlFor="keepLogged">Keep me logged in</label>
            </div>
            <a href="#" className="small text-decoration-none" style={{ color: '#4a7c2c' }}>Forgot Password?</a>
          </div>

          <button type="submit" style={styles.accessButton} className="w-100 mb-4 shadow">
            Login
          </button>
        </form>
      </div>
    </main>
  );
}