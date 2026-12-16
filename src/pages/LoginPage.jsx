import { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import LoginIllustration from '../components/auth/LoginIllustration';
import nirmaanLogo from '../assets/nirmaan_logo.png';

export default function LoginPage() {
  const { login, register } = useAuth();
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const toggleMode = () => {
    setIsLoginMode((prev) => !prev);
    setErrorMessage('');
    setPassword('');
    setConfirmPassword('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!isLoginMode) {
      if (username.trim().length < 3) {
        setErrorMessage('Username must be at least 3 characters.');
        return;
      }
      if (password.length < 6) {
        setErrorMessage('Password must be at least 6 characters.');
        return;
      }
      if (password !== confirmPassword) {
        setErrorMessage('Passwords do not match.');
        return;
      }
    }

    setSubmitting(true);
    try {
      if (isLoginMode) {
        await login(username, password);
      } else {
        await register(username, password, fullName);
      }
    } catch (err) {
      setErrorMessage(err.message || 'Authentication failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-illustration-pane">
        <LoginIllustration
          mouseX={mousePos.x}
          mouseY={mousePos.y}
          isPasswordFocused={isPasswordFocused}
          hasError={Boolean(errorMessage)}
        />
      </div>

      <div className="login-form-pane">
        <div className="login-form-wrapper">
          <div className="login-logo">
            <img src={nirmaanLogo} alt="Nirmaan Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </div>

          <h1 className="login-title">
            {isLoginMode ? 'Welcome back!' : 'Create an account'}
          </h1>
          <p className="login-subtitle">
            {isLoginMode
              ? 'Please enter your details to continue.'
              : 'Sign up to manage your own construction portfolio.'}
          </p>

          <form onSubmit={handleSubmit} className="login-form">
            {!isLoginMode && (
              <div className="form-group-full">
                <label htmlFor="login-fullname">Full Name</label>
                <input
                  id="login-fullname"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Arjun Mehta"
                />
              </div>
            )}

            <div className="form-group-full">
              <label htmlFor="login-username">Username</label>
              <input
                id="login-username"
                type="text"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (errorMessage) setErrorMessage('');
                }}
                placeholder={isLoginMode ? 'user' : 'min. 3 characters'}
                required
              />
            </div>

            <div className="form-group-full">
              <label htmlFor="login-password">Password</label>
              <input
                id="login-password"
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errorMessage) setErrorMessage('');
                }}
                onFocus={() => setIsPasswordFocused(true)}
                onBlur={() => setIsPasswordFocused(false)}
                placeholder={isLoginMode ? 'password' : 'min. 6 characters'}
                required
              />
            </div>

            {!isLoginMode && (
              <div className="form-group-full">
                <label htmlFor="login-confirm-password">Confirm Password</label>
                <input
                  id="login-confirm-password"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (errorMessage) setErrorMessage('');
                  }}
                  onFocus={() => setIsPasswordFocused(true)}
                  onBlur={() => setIsPasswordFocused(false)}
                  placeholder="re-enter password"
                  required
                />
              </div>
            )}

            {errorMessage && (
              <div style={{ color: '#ef4444', fontSize: '0.82rem', fontWeight: 600 }}>
                {errorMessage}
              </div>
            )}

            <button type="submit" className="btn-primary login-submit-btn" disabled={submitting}>
              {submitting
                ? isLoginMode
                  ? 'Signing in...'
                  : 'Creating account...'
                : isLoginMode
                  ? 'Log In'
                  : 'Sign Up'}
            </button>
          </form>

          <p className="login-toggle">
            {isLoginMode ? "Don't have an account? " : 'Already have an account? '}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                toggleMode();
              }}
            >
              {isLoginMode ? 'Sign up' : 'Log in'}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
