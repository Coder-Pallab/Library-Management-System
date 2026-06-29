import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/axios';
import { BookMarked, Clock, CheckCircle, AlertCircle, BookOpen, TrendingUp, ArrowUpRight } from 'lucide-react';

// ─── Inject fonts & base styles ────────────────────────────────────────────────
const style = document.createElement('style');
style.textContent = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

  :root {
    --ink:      #0f1117;
    --parchment:#f9f6f0;
    --cream:    #f3ede3;
    --accent:   #c8692a;
    --accent2:  #3a5c8a;
    --muted:    #7a7068;
    --border:   #e2d9cc;
    --card-bg:  #ffffff;
    --shadow-soft: 0 2px 16px 0 rgba(15,17,23,.06);
    --shadow-card: 0 4px 32px 0 rgba(15,17,23,.09);
  }

  .dash-root * { box-sizing: border-box; }

  .dash-root {
    font-family: 'DM Sans', sans-serif;
    background: var(--parchment);
    min-height: 100vh;
    padding: 48px 24px 80px;
    color: var(--ink);
  }

  /* ── Stagger-in animation ── */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .fadeUp { animation: fadeUp .55s cubic-bezier(.22,.68,0,1.2) both; }
  .delay-1 { animation-delay: .07s; }
  .delay-2 { animation-delay: .14s; }
  .delay-3 { animation-delay: .21s; }
  .delay-4 { animation-delay: .28s; }

  /* ── Header ── */
  .dash-header { max-width: 900px; margin: 0 auto 40px; }
  .dash-eyebrow {
    font-family: 'DM Sans', sans-serif;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: .16em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 10px;
  }
  .dash-title {
    font-family: 'Playfair Display', Georgia, serif;
    font-size: clamp(28px, 4vw, 42px);
    font-weight: 700;
    line-height: 1.15;
    color: var(--ink);
    margin: 0 0 8px;
  }
  .dash-subtitle {
    font-size: 14px;
    color: var(--muted);
    font-weight: 400;
    margin: 0;
  }

  /* ── Divider ornament ── */
  .ornament {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 28px 0 36px;
    max-width: 900px;
    margin-left: auto;
    margin-right: auto;
  }
  .ornament-line { flex: 1; height: 1px; background: var(--border); }
  .ornament-dot  { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); opacity: .6; }

  /* ── Stat cards ── */
  .stat-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 18px;
    max-width: 900px;
    margin: 0 auto 44px;
  }
  .stat-card {
    background: var(--card-bg);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 26px 24px;
    box-shadow: var(--shadow-card);
    position: relative;
    overflow: hidden;
    transition: transform .22s ease, box-shadow .22s ease;
  }
  .stat-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 40px rgba(15,17,23,.13);
  }
  .stat-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3px;
    border-radius: 16px 16px 0 0;
  }
  .stat-card.orange::before { background: linear-gradient(90deg, var(--accent), #e8934a); }
  .stat-card.blue::before   { background: linear-gradient(90deg, var(--accent2), #5b84b9); }
  .stat-card.green::before  { background: linear-gradient(90deg, #2d7d52, #4aad79); }

  .stat-icon-wrap {
    width: 44px; height: 44px;
    border-radius: 12px;
    display: flex; align-items: center; justify-content: center;
    margin-bottom: 18px;
  }
  .stat-icon-wrap.orange { background: #fdf0e8; color: var(--accent); }
  .stat-icon-wrap.blue   { background: #e8eef6; color: var(--accent2); }
  .stat-icon-wrap.green  { background: #e7f5ee; color: #2d7d52; }

  .stat-label {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: .1em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 6px;
  }
  .stat-value {
    font-family: 'Playfair Display', serif;
    font-size: 36px;
    font-weight: 700;
    color: var(--ink);
    line-height: 1;
  }
  .stat-trend {
    display: inline-flex;
    align-items: center;
    gap: 3px;
    font-size: 11px;
    font-weight: 600;
    color: #2d7d52;
    margin-top: 10px;
  }

  /* ── Section heading ── */
  .section-head {
    max-width: 900px;
    margin: 0 auto 18px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .section-title {
    font-family: 'Playfair Display', serif;
    font-size: 20px;
    font-weight: 600;
    color: var(--ink);
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .section-title-icon {
    width: 32px; height: 32px;
    border-radius: 8px;
    background: var(--cream);
    display: flex; align-items: center; justify-content: center;
    color: var(--accent);
    border: 1px solid var(--border);
  }
  .section-count {
    font-size: 12px;
    font-weight: 500;
    color: var(--muted);
    background: var(--cream);
    border: 1px solid var(--border);
    border-radius: 20px;
    padding: 3px 12px;
  }

  /* ── Transaction list ── */
  .tx-list {
    max-width: 900px;
    margin: 0 auto;
    background: var(--card-bg);
    border: 1px solid var(--border);
    border-radius: 20px;
    overflow: hidden;
    box-shadow: var(--shadow-card);
  }

  .tx-empty {
    padding: 64px 24px;
    text-align: center;
    color: var(--muted);
    font-size: 14px;
  }
  .tx-empty-icon {
    width: 56px; height: 56px;
    border-radius: 14px;
    background: var(--cream);
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 14px;
    color: var(--muted);
    border: 1px solid var(--border);
  }

  .tx-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px 28px;
    border-bottom: 1px solid var(--border);
    transition: background .16s ease;
    gap: 16px;
  }
  .tx-item:last-child { border-bottom: none; }
  .tx-item:hover { background: #fdfaf6; }

  .tx-left { display: flex; align-items: center; gap: 16px; min-width: 0; }
  .tx-book-icon {
    flex-shrink: 0;
    width: 46px; height: 46px;
    border-radius: 12px;
    background: var(--cream);
    border: 1px solid var(--border);
    display: flex; align-items: center; justify-content: center;
    color: var(--accent2);
  }
  .tx-title {
    font-family: 'Playfair Display', serif;
    font-size: 15px;
    font-weight: 600;
    color: var(--ink);
    margin-bottom: 3px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 320px;
  }
  .tx-author {
    font-size: 12px;
    color: var(--muted);
    margin-bottom: 4px;
  }
  .tx-due {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 11px;
    color: var(--muted);
    font-weight: 500;
  }
  .tx-due-icon { width: 12px; height: 12px; }

  .tx-right { display: flex; flex-direction: column; align-items: flex-end; gap: 8px; flex-shrink: 0; }

  /* ── Badges ── */
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: .04em;
    border-radius: 20px;
    padding: 4px 12px;
    border: 1px solid transparent;
  }
  .badge-returned { background: #eaf6ef; color: #1f6b41; border-color: #c5e8d4; }
  .badge-overdue  { background: #fef2f2; color: #b91c1c; border-color: #fecaca; }
  .badge-issued   { background: #fefce8; color: #854d0e; border-color: #fde68a; }

  .tx-user-tag {
    font-size: 11px;
    color: var(--muted);
    background: var(--cream);
    border: 1px solid var(--border);
    border-radius: 6px;
    padding: 2px 8px;
    font-weight: 500;
  }

  /* ── Loading ── */
  .dash-loading {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    font-family: 'DM Sans', sans-serif;
    background: var(--parchment);
    gap: 14px;
  }
  .dash-loading-spinner {
    width: 36px; height: 36px;
    border: 3px solid var(--border);
    border-top-color: var(--accent);
    border-radius: 50%;
    animation: spin .7s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  .dash-loading-text { font-size: 13px; color: var(--muted); letter-spacing: .06em; }

  @media (max-width: 600px) {
    .tx-item { flex-direction: column; align-items: flex-start; }
    .tx-right { align-items: flex-start; flex-direction: row; flex-wrap: wrap; }
    .tx-title { max-width: 240px; }
    .dash-root { padding: 32px 16px 60px; }
  }
`;
if (!document.querySelector('[data-dash-style]')) {
  style.setAttribute('data-dash-style', '1');
  document.head.appendChild(style);
}

// ─── Component ──────────────────────────────────────────────────────────────────
const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        if (user.role === 'Admin') {
          const txRes = await api.get('/transactions');
          const bookRes = await api.get('/books');
          setData({
            transactions: txRes.data,
            booksCount: bookRes.data.length,
            issuedCount: txRes.data.filter(t => t.status === 'Issued').length,
            overdueCount: txRes.data.filter(t => t.status !== 'Returned' && new Date(t.returnDate) < new Date()).length,
          });
        } else {
          const res = await api.get('/transactions/my');
          setData({ transactions: res.data });
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, [user]);

  if (loading) {
    return (
      <div className="dash-root dash-loading">
        <div className="dash-loading-spinner" />
        <p className="dash-loading-text">Loading your library…</p>
      </div>
    );
  }

  const isDue = (returnDate) => new Date(returnDate) < new Date();
  const txCount = data?.transactions?.length ?? 0;

  return (
    <div className="dash-root">

      {/* ── Header ── */}
      <header className="dash-header fadeUp">
        <p className="dash-eyebrow">Library Management</p>
        <h1 className="dash-title">Welcome back, {user.name}</h1>
        <p className="dash-subtitle">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </header>

      <div className="ornament fadeUp delay-1">
        <div className="ornament-line" />
        <div className="ornament-dot" />
        <div className="ornament-line" />
      </div>

      {/* ── Admin stat cards ── */}
      {user.role === 'Admin' && (
        <div className="stat-grid">
          <div className="stat-card orange fadeUp delay-1">
            <div className="stat-icon-wrap orange">
              <BookMarked size={20} />
            </div>
            <p className="stat-label">Total Books</p>
            <p className="stat-value">{data?.booksCount ?? '—'}</p>
            <span className="stat-trend">
              <TrendingUp size={12} /> In catalogue
            </span>
          </div>

          <div className="stat-card blue fadeUp delay-2">
            <div className="stat-icon-wrap blue">
              <Clock size={20} />
            </div>
            <p className="stat-label">Currently Issued</p>
            <p className="stat-value">{data?.issuedCount ?? '—'}</p>
            <span className="stat-trend" style={{ color: '#3a5c8a' }}>
              <ArrowUpRight size={12} /> Active loans
            </span>
          </div>

          <div className="stat-card green fadeUp delay-3">
            <div className="stat-icon-wrap green">
              <AlertCircle size={20} />
            </div>
            <p className="stat-label">Overdue</p>
            <p className="stat-value" style={{ color: data?.overdueCount > 0 ? '#b91c1c' : 'inherit' }}>
              {data?.overdueCount ?? '—'}
            </p>
            <span className="stat-trend" style={{ color: data?.overdueCount > 0 ? '#b91c1c' : '#2d7d52' }}>
              <AlertCircle size={12} /> Need attention
            </span>
          </div>
        </div>
      )}

      {/* ── Section heading ── */}
      <div className="section-head fadeUp delay-2">
        <h2 className="section-title">
          <span className="section-title-icon">
            <BookOpen size={16} />
          </span>
          {user.role === 'Admin' ? 'All Transactions' : 'My Borrowed Books'}
        </h2>
        {txCount > 0 && (
          <span className="section-count">{txCount} record{txCount !== 1 ? 's' : ''}</span>
        )}
      </div>

      {/* ── Transaction list ── */}
      <div className="tx-list fadeUp delay-3">
        {txCount === 0 ? (
          <div className="tx-empty">
            <div className="tx-empty-icon"><BookOpen size={24} /></div>
            <p>No transactions found.</p>
          </div>
        ) : (
          data.transactions.map((tx, i) => (
            <div className="tx-item" key={tx._id}
              style={{ animationDelay: `${.3 + i * .04}s` }}>

              <div className="tx-left">
                <div className="tx-book-icon">
                  <BookOpen size={20} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <p className="tx-title">{tx.bookId?.title ?? 'Unknown Title'}</p>
                  <p className="tx-author">by {tx.bookId?.author ?? 'Unknown Author'}</p>
                  <span className="tx-due">
                    <Clock className="tx-due-icon" />
                    Due {new Date(tx.returnDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                </div>
              </div>

              <div className="tx-right">
                {tx.status === 'Returned' ? (
                  <span className="badge badge-returned">
                    <CheckCircle size={11} /> Returned
                  </span>
                ) : isDue(tx.returnDate) ? (
                  <span className="badge badge-overdue">
                    <AlertCircle size={11} /> Overdue
                  </span>
                ) : (
                  <span className="badge badge-issued">
                    <Clock size={11} /> Issued
                  </span>
                )}
                {user.role === 'Admin' && tx.userId?.name && (
                  <span className="tx-user-tag">{tx.userId.name}</span>
                )}
              </div>

            </div>
          ))
        )}
      </div>

    </div>
  );
};

export default Dashboard;