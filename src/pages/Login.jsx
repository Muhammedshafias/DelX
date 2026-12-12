
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Login() {
  const navigate = useNavigate()

  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleLogin = (event) => {
    event.preventDefault()
    setError('')

    if (!email.trim() || !password) {
      setError('Please enter your email and password.')
      return
    }

    setError('Login authentication is not connected yet.')
  }

  return (
    <div className="login-page">

      <div className="login-card">

        <Link to="/" className="login-logo">
          Del<span>X</span>
        </Link>

        <h1>Welcome Back!</h1>
        <p className="login-subtitle">
          Sign in to continue shopping with DelX.
        </p>

        <form onSubmit={handleLogin}>

          <div className="login-field">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="login-field">
            <label>Password</label>

            <div className="password-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <div className="login-options">
            <label>
              <input type="checkbox" />
              Remember me
            </label>

            <button
              type="button"
              className="forgot-password"
              onClick={() => setError('Password recovery is not available yet.')}
            >
              Forgot Password?
            </button>
          </div>

          {error && (
            <p className="login-error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="login-submit">
            Login
          </button>

        </form>

        <p className="register-link">
          Don't have an account?
          {' '}
          <Link to="/register">Create Account</Link>
        </p>

        <Link to="/" className="login-home">
          ← Back to Home
        </Link>

      </div>
    </div>
  )
}

export default Login
