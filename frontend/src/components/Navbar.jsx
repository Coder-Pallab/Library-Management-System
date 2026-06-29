import { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Library, LogOut, User, LayoutDashboard, BookText } from 'lucide-react';

// ─── Styles ────────────────────────────────────────────────────────────────────
const style = document.createElement('style');
style.textContent = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@400;500;600&display=swap');

  :root {
    --ink:      #0f1117;
    --parchment:#f9f6f0;
    --cream:    #f3ede3;
    --accent:   #c8692a;
    --accent2:  #3a5c8a;
    --muted:    #7a7068;
    --border:   #e2d9cc;
  }

  .nb-root * { box-sizing: border-box; }

  .nb-root {
    position: sticky;
    top: 0;
    z-index: 50;
    background: rgba(249, 246, 240, 0.92);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border-bottom: 1px solid var(--border);
    font-family: 'DM Sans', sans-serif;
  }

  .nb-inner {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 28px;
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }

  /* ── Logo ── */
  .nb-logo {
    display: flex;
    align-items: center;
    gap: 11px;
    text-decoration: none;
    flex-shrink: 0;
  }
  .nb-logo-icon {
    width: 36px; height: 36px;
    border-radius: 10px;
    background: var(--ink);
    display: flex; align-items: center; justify-content: center;
    color: var(--parchment);
    flex-shrink: 0;
    position: relative;
    overflow: hidden;
  }
  /* accent stripe on logo */
  .nb-logo-icon::after {
    content: '';
    position: absolute;
    bottom: 0; left: 0; right: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--accent), #e8934a);
  }
  .nb-logo-name {
    font-family: 'Playfair Display', Georgia, serif;
    font-size: 18px;
    font-weight: 700;
    color: var(--ink);
    letter-spacing: -.01em;
    line-height: 1;
  }
  .nb-logo-name span {
    color: var(--accent);
  }

  /* ── Nav links ── */
  .nb-nav {
    display: flex;
    align-items: center;
    gap: 2px;
  }
  .nb-nav-item {
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 7px 16px;
    border-radius: 10px;
    font-size: 13px;
    font-weight: 500;
    color: var(--muted);
    text-decoration: none;
    transition: color .15s, background .15s;
    position: relative;
    white-space: nowrap;
  }
  .nb-nav-item:hover { color: var(--ink); background: var(--cream); }
  .nb-nav-item.active {
    color: var(--ink);
    font-weight: 600;
    background: var(--cream);
    border: 1px solid var(--border);
  }
  /* active underline dot */
  .nb-nav-item.active::after {
    content: '';
    position: absolute;
    bottom: 5px;
    left: 50%; transform: translateX(-50%);
    width: 4px; height: 4px;
    border-radius: 50%;
    background: var(--accent);
  }
  .nb-nav-item svg { width: 15px; height: 15px; flex-shrink: 0; }

  /* ── Right section ── */
  .nb-right {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
  }

  /* vertical rule */
  .nb-rule {
    width: 1px; height: 22px;
    background: var(--border);
    border-radius: 1px;
  }

  /* user chip */
  .nb-user {
    display: flex;
    align-items: center;
    gap: 10px;
    background: var(--card-bg, #fff);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 6px 14px 6px 8px;
  }
  .nb-user-avatar {
    width: 30px; height: 30px;
    border-radius: 8px;
    background: var(--cream);
    border: 1px solid var(--border);
    display: flex; align-items: center; justify-content: center;
    color: var(--accent);
    flex-shrink: 0;
  }
  .nb-user-name {
    font-size: 13px;
    font-weight: 600;
    color: var(--ink);
    line-height: 1.2;
    white-space: nowrap;
  }
  .nb-user-role {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: .1em;
    text-transform: uppercase;
    color: var(--accent);
    line-height: 1;
  }

  /* logout */
  .nb-logout {
    width: 34px; height: 34px;
    border-radius: 9px;
    border: 1px solid var(--border);
    background: none;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer;
    color: var(--muted);
    transition: background .15s, color .15s, border-color .15s;
  }
  .nb-logout:hover {
    background: #fef2f2;
    color: #b91c1c;
    border-color: #fecaca;
  }
  .nb-logout svg { width: 15px; height: 15px; }

  /* ── Bottom ornament line ── */
  .nb-ornament {
    height: 2px;
    background: linear-gradient(90deg, transparent 0%, var(--accent) 30%, var(--accent2) 70%, transparent 100%);
    opacity: .18;
  }

  @media (max-width: 640px) {
    .nb-inner { padding: 0 16px; }
    .nb-nav { display: none; }
    .nb-user-role { display: none; }
  }
`;
if (!document.querySelector('[data-nb-style]')) {
  style.setAttribute('data-nb-style', '1');
  document.head.appendChild(style);
}

// ─── NavItem ────────────────────────────────────────────────────────────────────
const NavItem = ({ to, icon: Icon, label }) => {
  const location = useLocation();
  const isActive = location.pathname === to || location.pathname.startsWith(to + '/');

  return (
    <Link to={to} className={`nb-nav-item ${isActive ? 'active' : ''}`}>
      <Icon />
      {label}
    </Link>
  );
};

// ─── Navbar ─────────────────────────────────────────────────────────────────────
const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="nb-root">
      <div className="nb-inner">

        {/* Logo */}
        <Link to="/dashboard" className="nb-logo">
          <div className="nb-logo-icon">
            <Library size={18} />
          </div>
          <span className="nb-logo-name">Library<span>Pro</span></span>
        </Link>

        {/* Nav links */}
        <div className="nb-nav">
          <NavItem to="/dashboard" icon={LayoutDashboard} label="Dashboard" />
          <NavItem to="/books"     icon={BookText}        label="Catalogue"  />
        </div>

        {/* Right */}
        <div className="nb-right">

          <div className="nb-rule" />

          {/* User chip */}
          <div className="nb-user">
            <div className="nb-user-avatar">
              <User size={14} />
            </div>
            <div>
              <p className="nb-user-name">{user?.name}</p>
              <p className="nb-user-role">{user?.role}</p>
            </div>
          </div>

          {/* Logout */}
          <button className="nb-logout" onClick={logout} title="Sign out">
            <LogOut />
          </button>

        </div>
      </div>

      {/* ornament */}
      <div className="nb-ornament" />
    </nav>
  );
};

export default Navbar;