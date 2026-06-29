import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/axios';
import { Library, Loader2, X, BookOpen, BookMarked, Bookmark } from 'lucide-react';

// ─── Styles ────────────────────────────────────────────────────────────────────
const style = document.createElement('style');
style.textContent = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,500&family=DM+Sans:wght@300;400;500;600&display=swap');

  :root {
    --ink:      #0f1117;
    --parchment:#f9f6f0;
    --cream:    #f3ede3;
    --accent:   #c8692a;
    --accent2:  #3a5c8a;
    --muted:    #7a7068;
    --border:   #e2d9cc;
  }

  .lg-root * { box-sizing: border-box; }

  .lg-root {
    min-height: 100vh;
    display: grid;
    grid-template-columns: 1fr 1fr;
    font-family: 'DM Sans', sans-serif;
  }

  /* ══════════════════ LEFT PANEL ══════════════════ */
  .lg-left {
    background: var(--parchment);
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 60px 64px;
    position: relative;
    overflow: hidden;
  }

  /* corner grain texture */
  .lg-left::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E");
    pointer-events: none;
  }

  /* decorative circle */
  .lg-left::after {
    content: '';
    position: absolute;
    bottom: -120px; right: -120px;
    width: 340px; height: 340px;
    border-radius: 50%;
    border: 40px solid var(--cream);
    pointer-events: none;
    opacity: .7;
  }

  .lg-form-wrap {
    max-width: 380px;
    width: 100%;
    position: relative;
    z-index: 1;
  }

  /* ── Logo ── */
  .lg-logo {
    display: flex;
    align-items: center;
    gap: 11px;
    margin-bottom: 48px;
    text-decoration: none;
  }
  .lg-logo-icon {
    width: 38px; height: 38px;
    background: var(--ink);
    border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    color: var(--parchment);
    position: relative;
    overflow: hidden;
    flex-shrink: 0;
  }
  .lg-logo-icon::after {
    content: '';
    position: absolute;
    bottom: 0; left: 0; right: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--accent), #e8934a);
  }
  .lg-logo-name {
    font-family: 'Playfair Display', Georgia, serif;
    font-size: 20px;
    font-weight: 700;
    color: var(--ink);
  }
  .lg-logo-name span { color: var(--accent); }

  /* ── Heading ── */
  .lg-eyebrow {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: .16em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 10px;
  }
  .lg-title {
    font-family: 'Playfair Display', Georgia, serif;
    font-size: clamp(26px, 3vw, 34px);
    font-weight: 700;
    color: var(--ink);
    line-height: 1.2;
    margin: 0 0 8px;
  }
  .lg-sub {
    font-size: 14px;
    color: var(--muted);
    margin-bottom: 36px;
  }

  /* ornament */
  .lg-ornament {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 32px;
  }
  .lg-ornament-line { flex: 1; height: 1px; background: var(--border); }
  .lg-ornament-dot  { width: 5px; height: 5px; border-radius: 50%; background: var(--accent); opacity: .5; }

  /* ── Form ── */
  .lg-form { display: flex; flex-direction: column; gap: 18px; }

  .lg-field { display: flex; flex-direction: column; gap: 6px; }
  .lg-label {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: .1em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .lg-input {
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    color: var(--ink);
    background: #fff;
    border: 1.5px solid var(--border);
    border-radius: 10px;
    padding: 11px 14px;
    outline: none;
    transition: border-color .18s, box-shadow .18s;
    width: 100%;
  }
  .lg-input::placeholder { color: #c4b9ae; }
  .lg-input:focus {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px rgba(200,105,42,.12);
  }

  /* ── Error ── */
  .lg-error {
    display: flex;
    align-items: center;
    gap: 8px;
    background: #fef2f2;
    border: 1px solid #fecaca;
    border-radius: 10px;
    padding: 11px 14px;
    font-size: 13px;
    color: #b91c1c;
    font-weight: 500;
  }

  /* ── Submit btn ── */
  .lg-submit {
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    font-weight: 600;
    color: #fff;
    background: var(--ink);
    border: none;
    border-radius: 10px;
    padding: 13px;
    width: 100%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    transition: background .18s, transform .18s;
    margin-top: 4px;
  }
  .lg-submit:hover:not(:disabled) { background: #2a2f3d; transform: translateY(-1px); }
  .lg-submit:disabled { opacity: .55; cursor: not-allowed; }

  /* ── Toggle ── */
  .lg-toggle {
    margin-top: 24px;
    text-align: center;
    font-size: 13px;
    color: var(--muted);
  }
  .lg-toggle-btn {
    background: none;
    border: none;
    cursor: pointer;
    color: var(--accent);
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 600;
    margin-left: 5px;
    padding: 0;
    transition: opacity .15s;
  }
  .lg-toggle-btn:hover { opacity: .75; }

  /* ══════════════════ RIGHT PANEL ══════════════════ */
  .lg-right {
    display: flex;
    flex-direction: column;
    background: var(--ink);
    position: relative;
    overflow: hidden;
  }

  /* book cover image */
  .lg-right-img {
    position: absolute;
    inset: 0;
    width: 100%; height: 100%;
    object-fit: cover;
    opacity: .12;
  }

  /* decorative geometric shapes */
  .lg-geo {
    position: absolute;
    border-radius: 50%;
    border: 1px solid rgba(226,217,204,.15);
  }
  .lg-geo-1 { width: 500px; height: 500px; top: -180px; right: -180px; }
  .lg-geo-2 { width: 300px; height: 300px; bottom: 60px; left: -100px; }
  .lg-geo-3 { width: 160px; height: 160px; top: 40%; right: 60px; }

  /* accent line */
  .lg-right-accent {
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--accent), #e8934a 50%, var(--accent2));
  }

  /* content */
  .lg-right-content {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 100%;
    padding: 56px 52px;
  }

  /* quote block */
  .lg-quote-wrap { margin-top: auto; margin-bottom: auto; }
  .lg-quote-mark {
    font-family: 'Playfair Display', Georgia, serif;
    font-size: 72px;
    color: var(--accent);
    opacity: .5;
    line-height: .8;
    margin-bottom: 16px;
  }
  .lg-quote {
    font-family: 'Playfair Display', Georgia, serif;
    font-size: clamp(20px, 2.5vw, 28px);
    font-weight: 600;
    font-style: italic;
    color: var(--parchment);
    line-height: 1.4;
    margin-bottom: 20px;
  }
  .lg-quote-attr {
    font-size: 12px;
    font-weight: 600;
    letter-spacing: .12em;
    text-transform: uppercase;
    color: rgba(249,246,240,.45);
  }

  /* floating book cards */
  .lg-shelf {
    display: flex;
    gap: 12px;
    align-items: flex-end;
  }
  .lg-shelf-card {
    background: rgba(249,246,240,.07);
    border: 1px solid rgba(226,217,204,.15);
    border-radius: 10px;
    padding: 12px 14px;
    display: flex;
    align-items: center;
    gap: 10px;
    backdrop-filter: blur(6px);
  }
  .lg-shelf-icon {
    width: 32px; height: 32px;
    border-radius: 8px;
    background: rgba(200,105,42,.25);
    display: flex; align-items: center; justify-content: center;
    color: #e8934a;
    flex-shrink: 0;
  }
  .lg-shelf-label { font-size: 11px; color: rgba(249,246,240,.55); font-weight: 500; }
  .lg-shelf-value { font-size: 16px; font-weight: 700; color: var(--parchment); line-height: 1; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(14px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .lg-form-wrap { animation: fadeUp .55s cubic-bezier(.22,.68,0,1.2) both; }

  @media (max-width: 768px) {
    .lg-root { grid-template-columns: 1fr; }
    .lg-right { display: none; }
    .lg-left  { padding: 48px 28px; align-items: center; }
    .lg-form-wrap { max-width: 100%; }
  }
`;
if (!document.querySelector('[data-lg-style]')) {
  style.setAttribute('data-lg-style', '1');
  document.head.appendChild(style);
}

// ─── Component ──────────────────────────────────────────────────────────────────
const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const endpoint = isLogin ? '/auth/login' : '/auth/register';
      const payload = isLogin
        ? { email: formData.email, password: formData.password }
        : formData;
      const response = await api.post(endpoint, payload);
      login(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const switchMode = () => { setIsLogin(!isLogin); setError(''); };

  return (
    <div className="lg-root">

      {/* ══ LEFT: Form ══ */}
      <div className="lg-left">
        <div className="lg-form-wrap">

          {/* Logo */}
          <div className="lg-logo">
            <div className="lg-logo-icon">
              <Library size={18} />
            </div>
            <span className="lg-logo-name">Library<span>Pro</span></span>
          </div>

          {/* Heading */}
          <p className="lg-eyebrow">{isLogin ? 'Welcome back' : 'Get started'}</p>
          <h2 className="lg-title">
            {isLogin ? 'Sign in to your\nlibrary account' : 'Create your\nnew account'}
          </h2>
          <p className="lg-sub">
            {isLogin
              ? 'Access your dashboard, books, and transactions.'
              : 'Start managing your books and borrowers today.'}
          </p>

          <div className="lg-ornament">
            <div className="lg-ornament-line" />
            <div className="lg-ornament-dot" />
            <div className="lg-ornament-line" />
          </div>

          {/* Form */}
          <form className="lg-form" onSubmit={handleSubmit}>
            {!isLogin && (
              <div className="lg-field">
                <label className="lg-label">Full Name</label>
                <input
                  className="lg-input"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Jane Austen"
                />
              </div>
            )}

            <div className="lg-field">
              <label className="lg-label">Email Address</label>
              <input
                className="lg-input"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="you@library.com"
              />
            </div>

            <div className="lg-field">
              <label className="lg-label">Password</label>
              <input
                className="lg-input"
                name="password"
                type="password"
                required
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
              />
            </div>

            {error && (
              <div className="lg-error">
                <X size={14} /> {error}
              </div>
            )}

            <button className="lg-submit" type="submit" disabled={loading}>
              {loading
                ? <Loader2 size={16} className="animate-spin" />
                : (isLogin ? 'Sign In' : 'Create Account')}
            </button>
          </form>

          {/* Toggle */}
          <div className="lg-toggle">
            {isLogin ? "Don't have an account?" : 'Already have an account?'}
            <button className="lg-toggle-btn" onClick={switchMode}>
              {isLogin ? 'Sign up' : 'Sign in'}
            </button>
          </div>

        </div>
      </div>

      {/* ══ RIGHT: Decorative panel ══ */}
      <div className="lg-right">
        <div className="lg-right-accent" />

        <img
          src="https://images.unsplash.com/photo-1512820790803-83ca734da794"
          alt=""
          className="lg-right-img"
          aria-hidden="true"
        />

        <div className="lg-geo lg-geo-1" />
        <div className="lg-geo lg-geo-2" />
        <div className="lg-geo lg-geo-3" />

        <div className="lg-right-content">
          <div className="lg-quote-wrap">
            <div className="lg-quote-mark">"</div>
            <p className="lg-quote">
              A library is not a luxury but one of the necessities of life.
            </p>
            <p className="lg-quote-attr">— Henry Ward Beecher</p>
          </div>

          <div className="lg-shelf">
            <div className="lg-shelf-card">
              <div className="lg-shelf-icon"><BookOpen size={15} /></div>
              <div>
                <p className="lg-shelf-label">Books catalogued</p>
                <p className="lg-shelf-value">1,240+</p>
              </div>
            </div>
            <div className="lg-shelf-card">
              <div className="lg-shelf-icon"><BookMarked size={15} /></div>
              <div>
                <p className="lg-shelf-label">Active loans</p>
                <p className="lg-shelf-value">86</p>
              </div>
            </div>
            <div className="lg-shelf-card">
              <div className="lg-shelf-icon"><Bookmark size={15} /></div>
              <div>
                <p className="lg-shelf-label">Members</p>
                <p className="lg-shelf-value">320</p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Login;