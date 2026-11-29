
import { useState } from 'react'

function Signup({ onSignup }) {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  })

  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    })

    setError('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (form.password !== form.confirmPassword) {
      setError('Password wanditse ntizihura.')
      return
    }

    if (form.password.length < 6) {
      setError('Password igomba kuba nibura inyuguti 6.')
      return
    }

    const { confirmPassword, ...signupData } = form
    onSignup?.(signupData)
  }

  return (
    <main className="auth-page">
      <section className="auth-card signup-card">
        <a href="/" className="auth-home-link">← IsiboLink</a>

        <img
          src="/isibolink-logo.png"
          alt="IsiboLink"
          className="auth-logo"
        />

        <h1>Fungura konti</h1>

        <p className="auth-description">
          Iyandikishe kugira ngo utangire gukurikirana amakuru n'amatangazo.
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Amazina yawe
            <input
              type="text"
              name="fullName"
              placeholder="Andika amazina yawe"
              value={form.fullName}
              onChange={handleChange}
              required
              autoComplete="name"
            />
          </label>

          <label>
            Email
            <input
              type="email"
              name="email"
              placeholder="example@gmail.com"
              value={form.email}
              onChange={handleChange}
              required
              autoComplete="email"
            />
          </label>

          <label>
            Numero ya telefoni
            <input
              type="tel"
              name="phone"
              placeholder="+250 7XX XXX XXX"
              value={form.phone}
              onChange={handleChange}
              required
              autoComplete="tel"
            />
          </label>

          <label>
            Password
            <div className="password-field">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Hitamo password"
                value={form.password}
                onChange={handleChange}
                required
                minLength={6}
                autoComplete="new-password"
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'Hisha' : 'Reba'}
              </button>
            </div>
          </label>

          <label>
            Ongera wandike password
            <input
              type="password"
              name="confirmPassword"
              placeholder="Emeza password yawe"
              value={form.confirmPassword}
              onChange={handleChange}
              required
              autoComplete="new-password"
            />
          </label>

          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="auth-submit">
            Iyandikishe →
          </button>
        </form>

        <p className="auth-footer">
          Usanzwe ufite konti? <a href="/login">Injira hano</a>
        </p>

        <div className="auth-security">
          <span>●</span> Amakuru yawe arinzwe
        </div>
      </section>
    </main>
  )
}

export default Signup
