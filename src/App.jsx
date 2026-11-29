import { useEffect, useState } from 'react'
import './App.css'

const API = 'http://localhost:5000'

const demoNews = [
  {
    _id: '1',
    title: 'Amakuru agezweho ku iterambere ry’abaturage',
    excerpt: 'Abaturage barakangurirwa gukomeza kugira uruhare mu iterambere ry’imiryango yabo.',
    category: 'Community',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=900',
    isBreaking: true,
    isTop: true,
    createdAt: new Date().toISOString(),
  },
  {
    _id: '2',
    title: 'Ikoranabuhanga rikomeje guhindura imibereho',
    excerpt: 'Gukoresha ikoranabuhanga bifasha abaturage kubona amakuru mu buryo bwihuse.',
    category: 'Technology',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900',
    isBreaking: false,
    isTop: true,
    createdAt: new Date().toISOString(),
  },
  {
    _id: '3',
    title: 'Uburezi ni inkingi y’iterambere rirambye',
    excerpt: 'Ababyeyi n’abarimu barashishikarizwa gufatanya guteza imbere uburezi.',
    category: 'Education',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=900',
    isBreaking: false,
    isTop: true,
    createdAt: new Date().toISOString(),
  },
  {
    _id: '4',
    title: 'Abaturage bashishikarizwa kubungabunga isuku',
    excerpt: 'Isuku ni ingenzi mu kurinda ubuzima no guteza imbere imibereho myiza.',
    category: 'Health',
    image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=900',
    isBreaking: false,
    isTop: false,
    createdAt: new Date().toISOString(),
  },
]

const translations = {
  rw: {
    home: 'Ahabanza',
    breaking: 'Amakuru yihutirwa',
    top: 'Amakuru y’ingenzi',
    latest: 'Amakuru mashya',
    announcements: 'Amatangazo',
    search: 'Shakisha amakuru...',
    login: 'Injira',
    signup: 'Iyandikishe',
    read: 'Soma inkuru',
    loading: 'Amakuru ari kuzanwa...',
    noNews: 'Nta makuru ahari.',
    noSearch: 'Nta nkuru ijyanye n’icyo washakishije ibonetse.',
    email: 'Email',
    password: 'Ijambo ry’ibanga',
    name: 'Amazina yuzuye',
    submitLogin: 'Injira muri konti',
    submitSignup: 'Fungura konti',
    back: 'Subira ahabanza',
    install: 'Shyiramo App',
    installHelp: 'Shyira IsiboLink kuri telefone cyangwa mudasobwa.',
    installInstructions: 'Fungura menu ya browser, uhitemo Add to Home Screen cyangwa Install App.',
    announcementsText: 'Amatangazo y’isibo n’ibikorwa by’abaturage azajya agaragara hano.',
    heroTitle: 'Amakuru agezweho,',
    heroHighlight: 'hafi yawe.',
    heroDescription: 'Amakuru, inkuru z’ingenzi n’amatangazo by’iwacu.',
    seeAll: 'Reba yose',
    breakingLabel: 'BYIHUTIRWA',
    footerDescription: 'Duhuza abaturage binyuze mu makuru n’itumanaho.',
    country: 'Rwanda',
    allRights: 'Uburenganzira bwose burabitswe.',
    category: 'Amakuru',
    close: 'Funga',
    loginPrompt: 'Usanzwe ufite konti?',
    signupPrompt: 'Nta konti ufite?',
    loginError: 'Hari ikibazo mu kwinjira.',
    serverError: 'Server ntiraboneka. Reba niba backend iri gukora.',
    success: 'Byagenze neza!',
    readTime: 'Inkuru',
  },

  en: {
    home: 'Home',
    breaking: 'Breaking News',
    top: 'Top News',
    latest: 'Latest News',
    announcements: 'Announcements',
    search: 'Search news...',
    login: 'Login',
    signup: 'Sign Up',
    read: 'Read story',
    loading: 'Loading news...',
    noNews: 'No news available.',
    noSearch: 'No stories match your search.',
    email: 'Email',
    password: 'Password',
    name: 'Full name',
    submitLogin: 'Login to account',
    submitSignup: 'Create account',
    back: 'Back home',
    install: 'Install App',
    installHelp: 'Install IsiboLink on your phone or computer.',
    installInstructions: 'Open your browser menu and select Add to Home Screen or Install App.',
    announcementsText: 'Community announcements and activities will appear here.',
    heroTitle: 'Latest news,',
    heroHighlight: 'closer to you.',
    heroDescription: 'Local news, important stories and community announcements.',
    seeAll: 'See all',
    breakingLabel: 'BREAKING',
    footerDescription: 'Connecting communities through news and information.',
    country: 'Rwanda',
    allRights: 'All rights reserved.',
    category: 'News',
    close: 'Close',
    loginPrompt: 'Already have an account?',
    signupPrompt: "Don't have an account?",
    loginError: 'There was a problem logging in.',
    serverError: 'Server is unavailable. Check whether the backend is running.',
    success: 'Successful!',
    readTime: 'Story',
  },

  fr: {
    home: 'Accueil',
    breaking: 'Actualités urgentes',
    top: 'À la une',
    latest: 'Dernières actualités',
    announcements: 'Annonces',
    search: 'Rechercher des actualités...',
    login: 'Connexion',
    signup: 'S’inscrire',
    read: 'Lire la suite',
    loading: 'Chargement des actualités...',
    noNews: 'Aucune actualité disponible.',
    noSearch: 'Aucun article ne correspond à votre recherche.',
    email: 'Adresse e-mail',
    password: 'Mot de passe',
    name: 'Nom complet',
    submitLogin: 'Se connecter',
    submitSignup: 'Créer un compte',
    back: 'Retour à l’accueil',
    install: 'Installer l’application',
    installHelp: 'Installez IsiboLink sur votre téléphone ou ordinateur.',
    installInstructions: 'Ouvrez le menu du navigateur et choisissez Ajouter à l’écran d’accueil ou Installer.',
    announcementsText: 'Les annonces et activités communautaires apparaîtront ici.',
    heroTitle: 'Les actualités,',
    heroHighlight: 'près de chez vous.',
    heroDescription: 'Actualités locales, informations importantes et annonces communautaires.',
    seeAll: 'Tout voir',
    breakingLabel: 'URGENT',
    footerDescription: 'Nous rapprochons les communautés grâce aux actualités et à l’information.',
    country: 'Rwanda',
    allRights: 'Tous droits réservés.',
    category: 'Actualités',
    close: 'Fermer',
    loginPrompt: 'Vous avez déjà un compte ?',
    signupPrompt: 'Vous n’avez pas de compte ?',
    loginError: 'Un problème est survenu lors de la connexion.',
    serverError: 'Serveur indisponible. Vérifiez que le backend fonctionne.',
    success: 'Opération réussie !',
    readTime: 'Article',
  },

  sw: {
    home: 'Mwanzo',
    breaking: 'Habari za Haraka',
    top: 'Habari Kuu',
    latest: 'Habari Mpya',
    announcements: 'Matangazo',
    search: 'Tafuta habari...',
    login: 'Ingia',
    signup: 'Jisajili',
    read: 'Soma zaidi',
    loading: 'Inapakia habari...',
    noNews: 'Hakuna habari zinazopatikana.',
    noSearch: 'Hakuna habari zinazolingana na utafutaji wako.',
    email: 'Barua pepe',
    password: 'Nenosiri',
    name: 'Jina kamili',
    submitLogin: 'Ingia kwenye akaunti',
    submitSignup: 'Fungua akaunti',
    back: 'Rudi mwanzo',
    install: 'Sakinisha App',
    installHelp: 'Sakinisha IsiboLink kwenye simu au kompyuta yako.',
    installInstructions: 'Fungua menyu ya kivinjari kisha uchague Add to Home Screen au Install App.',
    announcementsText: 'Matangazo na shughuli za jamii yataonekana hapa.',
    heroTitle: 'Habari za hivi karibuni,',
    heroHighlight: 'karibu nawe.',
    heroDescription: 'Habari za eneo lako, taarifa muhimu na matangazo ya jamii.',
    seeAll: 'Tazama zote',
    breakingLabel: 'HARAKA',
    footerDescription: 'Tunaunganisha jamii kupitia habari na taarifa.',
    country: 'Rwanda',
    allRights: 'Haki zote zimehifadhiwa.',
    category: 'Habari',
    close: 'Funga',
    loginPrompt: 'Tayari una akaunti?',
    signupPrompt: 'Huna akaunti?',
    loginError: 'Tatizo limetokea wakati wa kuingia.',
    serverError: 'Seva haipatikani. Hakikisha backend inafanya kazi.',
    success: 'Imefanikiwa!',
    readTime: 'Habari',
  },
}

const languageLocales = {
  rw: 'rw-RW',
  en: 'en-US',
  fr: 'fr-FR',
  sw: 'sw-TZ',
}

const categoryTranslations = {
  Community: {
    rw: 'Abaturage',
    en: 'Community',
    fr: 'Communauté',
    sw: 'Jamii',
  },
  Technology: {
    rw: 'Ikoranabuhanga',
    en: 'Technology',
    fr: 'Technologie',
    sw: 'Teknolojia',
  },
  Education: {
    rw: 'Uburezi',
    en: 'Education',
    fr: 'Éducation',
    sw: 'Elimu',
  },
  Health: {
    rw: 'Ubuzima',
    en: 'Health',
    fr: 'Santé',
    sw: 'Afya',
  },
  Politics: {
    rw: 'Politiki',
    en: 'Politics',
    fr: 'Politique',
    sw: 'Siasa',
  },
  Sports: {
    rw: 'Imikino',
    en: 'Sports',
    fr: 'Sports',
    sw: 'Michezo',
  },
  Business: {
    rw: 'Ubucuruzi',
    en: 'Business',
    fr: 'Économie',
    sw: 'Biashara',
  },
}

function App() {
  const [language, setLanguage] = useState(() => {
    try {
      return localStorage.getItem('isibolink-language') || 'rw'
    } catch {
      return 'rw'
    }
  })

  const [news, setNews] = useState(demoNews)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState('home')
  const [loading, setLoading] = useState(true)
  const [selectedNews, setSelectedNews] = useState(null)

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
  })

  const [installPrompt, setInstallPrompt] = useState(null)
  const [isInstalled, setIsInstalled] = useState(false)
  const [authLoading, setAuthLoading] = useState(false)

  const t = translations[language] || translations.rw
  const locale = languageLocales[language] || 'rw-RW'

  // Save selected language
  useEffect(() => {
    try {
      localStorage.setItem('isibolink-language', language)
    } catch {
      console.log('Language preference could not be saved.')
    }

    document.documentElement.lang = language
  }, [language])

  // Load news from backend
  useEffect(() => {
    let active = true

    async function loadNews() {
      try {
        const response = await fetch(`${API}/api/news`)

        if (!response.ok) {
          throw new Error('News API not available')
        }

        const data = await response.json()

        const receivedNews = Array.isArray(data)
          ? data
          : data.news || data.articles || []

        if (active && Array.isArray(receivedNews) && receivedNews.length > 0) {
          setNews(receivedNews)
        }
      } catch (error) {
        console.log('Using sample news:', error.message)
      } finally {
        if (active) setLoading(false)
      }
    }

    loadNews()

    return () => {
      active = false
    }
  }, [])

  // PWA installation
  useEffect(() => {
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true

    setIsInstalled(standalone)

    function handleInstallPrompt(event) {
      event.preventDefault()
      setInstallPrompt(event)
    }

    function handleInstalled() {
      setIsInstalled(true)
      setInstallPrompt(null)
    }

    window.addEventListener('beforeinstallprompt', handleInstallPrompt)
    window.addEventListener('appinstalled', handleInstalled)

    return () => {
      window.removeEventListener('beforeinstallprompt', handleInstallPrompt)
      window.removeEventListener('appinstalled', handleInstalled)
    }
  }, [])

  async function installApp() {
    if (!installPrompt) {
      alert(t.installInstructions)
      return
    }

    installPrompt.prompt()
    const choice = await installPrompt.userChoice

    if (choice.outcome === 'accepted') {
      setInstallPrompt(null)
    }
  }

  function formatDate(date) {
    if (!date) return ''

    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) return ''

    return new Intl.DateTimeFormat(locale, {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(parsedDate)
  }

  function getCategory(category) {
    if (!category) return t.category

    const translated = categoryTranslations[category]

    return translated ? translated[language] : category
  }

  function matchesSearch(item) {
    const text = `${item.title || ''} ${item.excerpt || ''} ${
      item.description || ''
    } ${item.category || ''}`

    return text.toLowerCase().includes(search.trim().toLowerCase())
  }

  const breakingNews = news.filter(
    item => item.isBreaking && matchesSearch(item)
  )

  const topNews = news.filter(
    item => item.isTop && matchesSearch(item)
  )

  const latestNews = news.filter(matchesSearch)

  async function submitAuth(event) {
    event.preventDefault()
    setAuthLoading(true)

    const endpoint =
      page === 'login' ? '/api/auth/login' : '/api/auth/register'

    try {
      const response = await fetch(`${API}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const data = await response.json()

      if (!response.ok) {
        alert(data.message || t.loginError)
        return
      }

      if (data.token) {
        localStorage.setItem('isibolink-token', data.token)
      }

      alert(data.message || t.success)

      setPage(page === 'login' ? 'home' : 'login')
      setForm({
        fullName: '',
        email: '',
        password: '',
      })
    } catch {
      alert(t.serverError)
    } finally {
      setAuthLoading(false)
    }
  }

  function NewsCard({ item, featured = false }) {
    return (
      <article className={`news-card ${featured ? 'featured-card' : ''}`}>
        <div className="news-image-wrap">
          <img
            src={
              item.image ||
              'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=900'
            }
            alt={item.title || t.category}
            loading="lazy"
          />

          {item.isBreaking && (
            <span className="image-breaking-label">
              {t.breakingLabel}
            </span>
          )}
        </div>

        <div className="news-card-content">
          <span className="category-tag">
            {getCategory(item.category)}
          </span>

          <h3>{item.title}</h3>

          <p>{item.excerpt || item.description || ''}</p>

          <div className="news-date">
            {formatDate(item.createdAt)}
          </div>

          <button
            className="read-more"
            onClick={() => setSelectedNews(item)}
          >
            {t.read} →
          </button>
        </div>
      </article>
    )
  }

  // Login and signup pages
  if (page === 'login' || page === 'signup') {
    return (
      <main className="auth-page">
        <section className="auth-card">
          <button
            className="auth-home-link"
            onClick={() => setPage('home')}
          >
            ← {t.back}
          </button>

          <img
            src="/isibolink-logo.png"
            alt="IsiboLink"
            className="auth-logo"
            onError={e => {
              e.currentTarget.style.display = 'none'
            }}
          />

          <h1>{page === 'login' ? t.login : t.signup}</h1>

          <form className="auth-form" onSubmit={submitAuth}>
            {page === 'signup' && (
              <label>
                {t.name}
                <input
                  type="text"
                  required
                  autoComplete="name"
                  value={form.fullName}
                  onChange={e =>
                    setForm({ ...form, fullName: e.target.value })
                  }
                />
              </label>
            )}

            <label>
              {t.email}
              <input
                type="email"
                required
                autoComplete="email"
                value={form.email}
                onChange={e =>
                  setForm({ ...form, email: e.target.value })
                }
              />
            </label>

            <label>
              {t.password}
              <input
                type="password"
                required
                minLength={6}
                autoComplete={
                  page === 'login' ? 'current-password' : 'new-password'
                }
                value={form.password}
                onChange={e =>
                  setForm({ ...form, password: e.target.value })
                }
              />
            </label>

            <button
              type="submit"
              className="auth-submit"
              disabled={authLoading}
            >
              {authLoading
                ? t.loading
                : page === 'login'
                  ? t.submitLogin
                  : t.submitSignup}
            </button>
          </form>

          <p className="auth-footer">
            {page === 'login' ? t.signupPrompt : t.loginPrompt}{' '}
            <button
              onClick={() =>
                setPage(page === 'login' ? 'signup' : 'login')
              }
            >
              {page === 'login' ? t.signup : t.login}
            </button>
          </p>

          <div className="auth-language">
            <select
              className="language-select"
              value={language}
              onChange={e => setLanguage(e.target.value)}
              aria-label="Select language"
            >
              <option value="rw">🇷🇼 Kinyarwanda</option>
              <option value="en">🇬🇧 English</option>
              <option value="fr">🇫🇷 Français</option>
              <option value="sw">🇹🇿 Kiswahili</option>
            </select>
          </div>
        </section>
      </main>
    )
  }

  return (
    <>
      <header className="navbar">
        <div className="navbar-inner">
          <a href="#home" className="navbar-brand">
            <img
              src="/isibolink-logo.png"
              alt="IsiboLink"
              onError={e => {
                e.currentTarget.style.display = 'none'
              }}
            />
            <span>IsiboLink</span>
          </a>

          <nav className="navbar-links">
            <a href="#home">{t.home}</a>
            <a href="#breaking">{t.breaking}</a>
            <a href="#top">{t.top}</a>
            <a href="#latest">{t.latest}</a>
            <a href="#announcements">{t.announcements}</a>
          </nav>

          <div className="nav-actions">
            <select
              className="language-select"
              value={language}
              onChange={e => setLanguage(e.target.value)}
              aria-label="Select language"
            >
              <option value="rw">🇷🇼 Kinyarwanda</option>
              <option value="en">🇬🇧 English</option>
              <option value="fr">🇫🇷 Français</option>
              <option value="sw">🇹🇿 Kiswahili</option>
            </select>

            {!isInstalled && (
              <button
                className="install-button"
                onClick={installApp}
                title={t.installHelp}
              >
                ↓ <span>{t.install}</span>
              </button>
            )}

            <button
              className="login-link"
              onClick={() => setPage('login')}
            >
              {t.login}
            </button>

            <button
              className="signup-link"
              onClick={() => setPage('signup')}
            >
              {t.signup}
            </button>
          </div>
        </div>
      </header>

      <main id="home">
        <section className="hero">
          <div className="container hero-compact">
            <div className="hero-text">
              <span className="hero-label">ISIBOLINK NEWS</span>

              <h1>
                {t.heroTitle}
                <span> {t.heroHighlight}</span>
              </h1>

              <p>{t.heroDescription}</p>
            </div>

            <div className="hero-search">
              <input
                className="search-input"
                type="search"
                placeholder={t.search}
                value={search}
                onChange={e => setSearch(e.target.value)}
              />

              <span>⌕</span>
            </div>
          </div>
        </section>

        <div className="container homepage-content">
          {/* Breaking news */}
          {breakingNews.length > 0 && (
            <section className="breaking-strip" id="breaking">
              <div className="breaking-heading">
                <span className="breaking-dot"></span>
                {t.breaking}
              </div>

              <div className="breaking-items">
                {breakingNews.slice(0, 3).map(item => (
                  <button
                    key={item._id || item.id}
                    onClick={() => setSelectedNews(item)}
                  >
                    {item.title}
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Top news */}
          <section className="news-section top-section" id="top">
            <div className="section-heading">
              <h2>
                <span className="heading-blue-mark"></span>
                {t.top}
              </h2>

              <a href="#latest">{t.seeAll} →</a>
            </div>

            <div className="news-grid top-news-grid">
              {topNews.length > 0 ? (
                topNews.slice(0, 3).map(item => (
                  <NewsCard
                    key={item._id || item.id}
                    item={item}
                    featured
                  />
                ))
              ) : (
                <p>{search ? t.noSearch : t.noNews}</p>
              )}
            </div>
          </section>

          {/* Latest news */}
          <section className="news-section latest-section" id="latest">
            <div className="section-heading">
              <h2>
                <span className="heading-green-mark"></span>
                {t.latest}
              </h2>
            </div>

            {loading && (
              <p className="loading-text">{t.loading}</p>
            )}

            <div className="news-grid">
              {latestNews.length > 0 ? (
                latestNews.slice(0, 6).map(item => (
                  <NewsCard
                    key={item._id || item.id}
                    item={item}
                  />
                ))
              ) : (
                !loading && <p>{search ? t.noSearch : t.noNews}</p>
              )}
            </div>
          </section>

          {/* Announcements */}
          <section
            className="announcements-section"
            id="announcements"
          >
            <div className="section-heading">
              <h2>
                <span className="heading-red-mark"></span>
                {t.announcements}
              </h2>
            </div>

            <p>{t.announcementsText}</p>
          </section>
        </div>
      </main>

      {/* News reading modal */}
      {selectedNews && (
        <div
          className="news-modal-overlay"
          onClick={() => setSelectedNews(null)}
        >
          <article
            className="news-modal"
            onClick={e => e.stopPropagation()}
          >
            <button
              className="news-modal-close"
              onClick={() => setSelectedNews(null)}
              aria-label={t.close}
            >
              ×
            </button>

            <img
              src={
                selectedNews.image ||
                'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=900'
              }
              alt={selectedNews.title}
            />

            <div className="news-modal-content">
              <span className="category-tag">
                {getCategory(selectedNews.category)}
              </span>

              <h2>{selectedNews.title}</h2>

              <div className="news-date">
                {formatDate(selectedNews.createdAt)}
              </div>

              <p>
                {selectedNews.excerpt ||
                  selectedNews.description ||
                  ''}
              </p>

              <button
                className="read-more"
                onClick={() => setSelectedNews(null)}
              >
                {t.close}
              </button>
            </div>
          </article>
        </div>
      )}

      <footer className="footer">
        <div className="container footer-content">
          <div>
            <h3>IsiboLink</h3>
            <p>{t.footerDescription}</p>
          </div>

          <div>
            <h4>{t.home}</h4>
            <p><a href="#breaking">{t.breaking}</a></p>
            <p><a href="#top">{t.top}</a></p>
            <p><a href="#latest">{t.latest}</a></p>
          </div>

          <div>
            <h4>{t.announcements}</h4>
            <p>{t.country}</p>
            <p>IsiboLink</p>
          </div>
        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} IsiboLink. {t.allRights}
        </div>
      </footer>
    </>
  )
}

export default App