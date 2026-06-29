import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/axios';
import { BookOpen, User, Tag, Key, Loader2, ArrowLeft, CheckCircle, AlertCircle, Pencil, Trash2 } from 'lucide-react';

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
    --card-bg:  #ffffff;
    --shadow-card: 0 4px 32px rgba(15,17,23,.09);
  }

  .bd-root * { box-sizing: border-box; }

  .bd-root {
    font-family: 'DM Sans', sans-serif;
    background: var(--parchment);
    min-height: 100vh;
    padding: 48px 24px 80px;
    color: var(--ink);
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .fadeUp { animation: fadeUp .5s cubic-bezier(.22,.68,0,1.2) both; }
  .delay-1 { animation-delay: .07s; }
  .delay-2 { animation-delay: .14s; }
  .delay-3 { animation-delay: .20s; }

  /* ── Back ── */
  .bd-back {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    font-size: 13px;
    font-weight: 500;
    color: var(--muted);
    background: none;
    border: none;
    cursor: pointer;
    padding: 0;
    margin-bottom: 28px;
    transition: color .15s;
    max-width: 1000px;
    margin-left: auto;
    margin-right: auto;
    display: flex;
  }
  .bd-back:hover { color: var(--ink); }

  /* ── Alerts ── */
  .bd-alerts { max-width: 1000px; margin: 0 auto 20px; display: flex; flex-direction: column; gap: 10px; }
  .bd-alert {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 16px;
    border-radius: 12px;
    font-size: 13px;
    font-weight: 500;
    border: 1px solid;
  }
  .bd-alert.error   { background: #fef2f2; color: #b91c1c; border-color: #fecaca; }
  .bd-alert.success { background: #eaf6ef; color: #1f6b41; border-color: #c5e8d4; }

  /* ── Main card ── */
  .bd-card {
    max-width: 1000px;
    margin: 0 auto;
    background: var(--card-bg);
    border: 1px solid var(--border);
    border-radius: 24px;
    overflow: hidden;
    box-shadow: var(--shadow-card);
    display: flex;
    flex-direction: row;
  }

  /* ── Cover panel ── */
  .bd-cover-panel {
    width: 320px;
    flex-shrink: 0;
    background: var(--cream);
    border-right: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 40px 32px;
    position: relative;
    overflow: hidden;
  }
  /* subtle grain texture */
  .bd-cover-panel::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
    pointer-events: none;
    opacity: .6;
  }
  .bd-cover-img {
    width: 100%;
    aspect-ratio: 2/3;
    object-fit: cover;
    border-radius: 12px;
    box-shadow: 0 12px 40px rgba(15,17,23,.18), 0 2px 8px rgba(15,17,23,.1);
    position: relative;
    z-index: 1;
  }
  .bd-cover-placeholder {
    width: 100%;
    aspect-ratio: 2/3;
    background: linear-gradient(145deg, #ede4d5, #ddd3c2);
    border-radius: 12px;
    box-shadow: 0 12px 40px rgba(15,17,23,.14);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    color: var(--muted);
    position: relative;
    z-index: 1;
  }
  .bd-cover-placeholder-title {
    font-family: 'Playfair Display', serif;
    font-size: 13px;
    font-style: italic;
    text-align: center;
    padding: 0 16px;
    line-height: 1.4;
    color: var(--muted);
  }

  /* ── Details panel ── */
  .bd-details-panel {
    flex: 1;
    padding: 44px 44px 40px;
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  /* availability badge */
  .bd-avail-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: .1em;
    text-transform: uppercase;
    padding: 5px 14px;
    border-radius: 20px;
    border: 1px solid;
    margin-bottom: 20px;
    align-self: flex-start;
  }
  .bd-avail-badge.avail   { background: #eaf6ef; color: #1f6b41; border-color: #c5e8d4; }
  .bd-avail-badge.unavail { background: #fef2f2; color: #b91c1c; border-color: #fecaca; }
  .bd-avail-dot {
    width: 7px; height: 7px;
    border-radius: 50%;
    flex-shrink: 0;
  }
  .bd-avail-badge.avail .bd-avail-dot   { background: #2d7d52; }
  .bd-avail-badge.unavail .bd-avail-dot { background: #b91c1c; }

  .bd-title {
    font-family: 'Playfair Display', Georgia, serif;
    font-size: clamp(24px, 3.5vw, 36px);
    font-weight: 700;
    color: var(--ink);
    line-height: 1.2;
    margin: 0 0 10px;
  }
  .bd-author {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 15px;
    color: var(--muted);
    margin-bottom: 32px;
    font-style: italic;
  }
  .bd-author svg { color: var(--accent); flex-shrink: 0; }

  /* ornament */
  .bd-ornament {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 28px;
  }
  .bd-ornament-line { flex: 1; height: 1px; background: var(--border); }
  .bd-ornament-dot  { width: 5px; height: 5px; border-radius: 50%; background: var(--accent); opacity: .5; }

  /* meta row */
  .bd-meta { display: flex; flex-direction: column; gap: 14px; margin-bottom: 36px; flex: 1; }
  .bd-meta-item {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 14px;
  }
  .bd-meta-icon-wrap {
    width: 34px; height: 34px;
    border-radius: 9px;
    background: var(--cream);
    border: 1px solid var(--border);
    display: flex; align-items: center; justify-content: center;
    color: var(--accent);
    flex-shrink: 0;
  }
  .bd-meta-label { font-weight: 500; color: var(--muted); min-width: 72px; }
  .bd-meta-value { font-weight: 600; color: var(--ink); }

  /* ── Actions ── */
  .bd-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    padding-top: 28px;
    border-top: 1px solid var(--border);
  }

  .bd-btn {
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 600;
    border-radius: 10px;
    padding: 11px 24px;
    border: none;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    transition: background .18s, transform .18s, opacity .18s;
  }
  .bd-btn:hover:not(:disabled) { transform: translateY(-1px); }
  .bd-btn:disabled { opacity: .55; cursor: not-allowed; }

  .bd-btn-primary {
    background: var(--ink);
    color: #fff;
  }
  .bd-btn-primary:hover:not(:disabled) { background: #2a2f3d; }

  .bd-btn-ghost {
    background: var(--cream);
    color: var(--ink);
    border: 1.5px solid var(--border);
  }
  .bd-btn-ghost:hover:not(:disabled) { background: var(--border); }

  .bd-btn-edit {
    background: #e8eef6;
    color: var(--accent2);
  }
  .bd-btn-edit:hover:not(:disabled) { background: #d4e1f0; }

  .bd-btn-delete {
    background: #fef2f2;
    color: #b91c1c;
    border: 1.5px solid #fecaca;
  }
  .bd-btn-delete:hover:not(:disabled) { background: #fee2e2; }

  /* ── Loading / error screens ── */
  .bd-center {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: var(--parchment);
    font-family: 'DM Sans', sans-serif;
    gap: 14px;
  }
  .bd-spinner {
    width: 36px; height: 36px;
    border: 3px solid var(--border);
    border-top-color: var(--accent);
    border-radius: 50%;
    animation: spin .7s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  .bd-center-text { font-size: 13px; color: var(--muted); letter-spacing: .06em; }
  .bd-not-found { font-family: 'Playfair Display', serif; font-size: 22px; color: #b91c1c; }

  /* ── Confirm dialog overlay ── */
  .bd-confirm-overlay {
    position: fixed;
    inset: 0;
    background: rgba(15,17,23,.45);
    backdrop-filter: blur(4px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 100;
    animation: fadeUp .2s ease both;
  }
  .bd-confirm-box {
    background: var(--card-bg);
    border: 1px solid var(--border);
    border-radius: 20px;
    padding: 36px 36px 28px;
    max-width: 380px;
    width: 90%;
    box-shadow: 0 20px 60px rgba(15,17,23,.2);
    text-align: center;
  }
  .bd-confirm-icon {
    width: 56px; height: 56px;
    border-radius: 14px;
    background: #fef2f2;
    border: 1px solid #fecaca;
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 18px;
    color: #b91c1c;
  }
  .bd-confirm-title {
    font-family: 'Playfair Display', serif;
    font-size: 20px;
    font-weight: 700;
    color: var(--ink);
    margin-bottom: 8px;
  }
  .bd-confirm-sub { font-size: 13px; color: var(--muted); margin-bottom: 28px; }
  .bd-confirm-actions { display: flex; gap: 10px; justify-content: center; }

  @media (max-width: 700px) {
    .bd-root { padding: 28px 14px 60px; }
    .bd-card { flex-direction: column; }
    .bd-cover-panel { width: 100%; border-right: none; border-bottom: 1px solid var(--border); padding: 28px 24px; }
    .bd-cover-img, .bd-cover-placeholder { max-width: 180px; }
    .bd-details-panel { padding: 28px 24px 28px; }
  }
`;
if (!document.querySelector('[data-bd-style]')) {
  style.setAttribute('data-bd-style', '1');
  document.head.appendChild(style);
}

// ─── Component ──────────────────────────────────────────────────────────────────
const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await api.get(`/books/${id}`);
        setBook(res.data);
      } catch {
        setError('Book not found or error loading it.');
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  const handleIssue = async () => {
    try {
      setActionLoading(true); setError(null);
      await api.post('/transactions/issue', { bookId: id });
      setSuccess('Book successfully issued for 7 days!');
      setBook({ ...book, availability: false });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to issue book.');
    } finally { setActionLoading(false); }
  };

  const handleReturn = async () => {
    try {
      setActionLoading(true); setError(null);
      await api.post('/transactions/return', { bookId: id });
      setSuccess('Book successfully returned!');
      setBook({ ...book, availability: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to return book.');
    } finally { setActionLoading(false); }
  };

  const handleDelete = async () => {
    try {
      setActionLoading(true);
      await api.delete(`/books/${id}`);
      navigate('/books');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete book.');
      setActionLoading(false);
      setConfirmDelete(false);
    }
  };

  if (loading) {
    return (
      <div className="bd-center">
        <div className="bd-spinner" />
        <p className="bd-center-text">Loading book details…</p>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="bd-center">
        <p className="bd-not-found">{error || 'Book not found.'}</p>
      </div>
    );
  }

  return (
    <div className="bd-root">

      {/* ── Back ── */}
      <button className="bd-back fadeUp" onClick={() => navigate('/books')}>
        <ArrowLeft size={15} /> Back to Catalogue
      </button>

      {/* ── Alerts ── */}
      {(error || success) && (
        <div className="bd-alerts fadeUp">
          {error   && <div className="bd-alert error">  <AlertCircle size={15} /> {error}   </div>}
          {success && <div className="bd-alert success"><CheckCircle size={15} /> {success} </div>}
        </div>
      )}

      {/* ── Main card ── */}
      <div className="bd-card fadeUp delay-1">

        {/* Cover panel */}
        <div className="bd-cover-panel">
          {book.imageUrl ? (
            <img src={book.imageUrl} alt={book.title} className="bd-cover-img" />
          ) : (
            <div className="bd-cover-placeholder">
              <BookOpen size={36} />
              <p className="bd-cover-placeholder-title">{book.title}</p>
            </div>
          )}
        </div>

        {/* Details panel */}
        <div className="bd-details-panel">

          {/* Availability */}
          <span className={`bd-avail-badge ${book.availability ? 'avail' : 'unavail'}`}>
            <span className="bd-avail-dot" />
            {book.availability ? 'Available for Checkout' : 'Currently Unavailable'}
          </span>

          <h1 className="bd-title">{book.title}</h1>
          <p className="bd-author">
            <User size={15} /> By {book.author}
          </p>

          <div className="bd-ornament">
            <div className="bd-ornament-line" />
            <div className="bd-ornament-dot" />
            <div className="bd-ornament-line" />
          </div>

          {/* Meta */}
          <div className="bd-meta">
            <div className="bd-meta-item">
              <div className="bd-meta-icon-wrap"><Tag size={15} /></div>
              <span className="bd-meta-label">Category</span>
              <span className="bd-meta-value">{book.category || '—'}</span>
            </div>
            <div className="bd-meta-item">
              <div className="bd-meta-icon-wrap"><Key size={15} /></div>
              <span className="bd-meta-label">ISBN</span>
              <span className="bd-meta-value">{book.isbn || 'N/A'}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="bd-actions">
            {book.availability ? (
              <button className="bd-btn bd-btn-primary" onClick={handleIssue} disabled={actionLoading}>
                {actionLoading && <Loader2 size={14} className="animate-spin" />}
                Borrow for 7 Days
              </button>
            ) : (
              <button className="bd-btn bd-btn-ghost" onClick={handleReturn} disabled={actionLoading}>
                {actionLoading && <Loader2 size={14} className="animate-spin" />}
                Return Book
              </button>
            )}

            {user?.role === 'Admin' && (
              <>
                <button className="bd-btn bd-btn-edit" onClick={() => navigate(`/books/edit/${id}`)}>
                  <Pencil size={14} /> Edit Details
                </button>
                <button className="bd-btn bd-btn-delete" onClick={() => setConfirmDelete(true)} disabled={actionLoading}>
                  <Trash2 size={14} /> Delete
                </button>
              </>
            )}
          </div>

        </div>
      </div>

      {/* ── Delete confirm dialog ── */}
      {confirmDelete && (
        <div className="bd-confirm-overlay" onClick={() => setConfirmDelete(false)}>
          <div className="bd-confirm-box" onClick={e => e.stopPropagation()}>
            <div className="bd-confirm-icon"><Trash2 size={24} /></div>
            <p className="bd-confirm-title">Delete this book?</p>
            <p className="bd-confirm-sub">This action cannot be undone. The book will be permanently removed from the catalogue.</p>
            <div className="bd-confirm-actions">
              <button className="bd-btn bd-btn-ghost" onClick={() => setConfirmDelete(false)}>Cancel</button>
              <button className="bd-btn bd-btn-delete" onClick={handleDelete} disabled={actionLoading}>
                {actionLoading && <Loader2 size={14} className="animate-spin" />}
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default BookDetails;