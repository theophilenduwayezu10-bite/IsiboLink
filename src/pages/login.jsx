
import { useState } from 'react'

function Login({ onLogin }) {
  const [form, setForm] = useState({
    email: '',
    password: '',
  })

  const [showPassword, setShowPassword] = useState(false)

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onLogin?.(form)
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <a href="/" className="auth-home-link">← IsiboLink</a>

        <img
          src="/isibolink-logo.png"
          alt="IsiboLink"
          className="auth-logo"
        />

        <h1>Murakaza neza!</h1>

        <p className="auth-description">
          Injira muri konti yawe kugira ngo ukomeze gukoresha IsiboLink.
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Email
            <input
              type="email"
              name="email"
              placeholder="Andika email yawe"
              value={form.email}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Password
            <div className="password-field">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Andika password yawe"
                value={form.password}
                onChange={handleChange}
                required
                minLength={6}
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

          <div className="auth-options">
            <label className="remember-option">
              <input type="checkbox" />
              Nyibuka
            </label>

            <a href="/forgot-password">Wibagiwe password?</a>
          </div>

          <button type="submit" className="auth-submit">
            Injira muri konti →
          </button>
        </form>

        <p className="auth-footer">
          Nta konti ufite? <a href="/signup">Iyandikishe hano</a>
        </p>

        <div className="auth-security">
          <span>●</span> Konti yawe irinzwe
        </div>
      </section>
    </main>
  )
}

export default Login
