import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/axios';
import { Search, Plus, BookOpen, Loader2, X } from 'lucide-react';

// ─── Styles ────────────────────────────────────────────────────────────────────
const style = document.createElement('style');
style.textContent = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap');

  :root {
    --ink:      #0f1117;
    --parchment:#f9f6f0;
    --cream:    #f3ede3;
    --accent:   #c8692a;
    --accent2:  #3a5c8a;
    --muted:    #7a7068;
    --border:   #e2d9cc;
    --card-bg:  #ffffff;
    --shadow-card: 0 4px 24px rgba(15,17,23,.08);
  }

  .bl-root * { box-sizing: border-box; }

  .bl-root {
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

  /* ── Header ── */
  .bl-header {
    max-width: 1200px;
    margin: 0 auto 36px;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 20px;
  }
  .bl-eyebrow {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: .16em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 8px;
  }
  .bl-title {
    font-family: 'Playfair Display', Georgia, serif;
    font-size: clamp(26px, 4vw, 40px);
    font-weight: 700;
    color: var(--ink);
    margin: 0 0 6px;
    line-height: 1.15;
  }
  .bl-subtitle {
    font-size: 14px;
    color: var(--muted);
    margin: 0;
  }

  /* ── Add button ── */
  .bl-add-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 11px 22px;
    background: var(--ink);
    color: #fff;
    border: none;
    border-radius: 10px;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: .03em;
    text-decoration: none;
    cursor: pointer;
    transition: background .18s, transform .18s;
    white-space: nowrap;
  }
  .bl-add-btn:hover { background: #2a2f3d; transform: translateY(-1px); }
  .bl-add-btn svg { width: 16px; height: 16px; }

  /* ── Search bar ── */
  .bl-search-wrap {
    max-width: 1200px;
    margin: 0 auto 36px;
  }
  .bl-search-form {
    display: flex;
    gap: 10px;
    background: var(--card-bg);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 10px 14px;
    box-shadow: var(--shadow-card);
    align-items: center;
  }
  .bl-search-icon { color: var(--muted); flex-shrink: 0; width: 18px; height: 18px; }
  .bl-search-input {
    flex: 1;
    border: none;
    outline: none;
    background: transparent;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    color: var(--ink);
    min-width: 0;
  }
  .bl-search-input::placeholder { color: var(--muted); }
  .bl-search-clear {
    background: none;
    border: none;
    cursor: pointer;
    color: var(--muted);
    display: flex;
    align-items: center;
    padding: 2px;
    border-radius: 50%;
    transition: color .15s, background .15s;
  }
  .bl-search-clear:hover { color: var(--ink); background: var(--cream); }
  .bl-search-divider { width: 1px; height: 24px; background: var(--border); }
  .bl-search-btn {
    background: var(--accent);
    color: #fff;
    border: none;
    border-radius: 8px;
    padding: 8px 20px;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    transition: background .16s, transform .16s;
    white-space: nowrap;
  }
  .bl-search-btn:hover { background: #b05a22; transform: translateY(-1px); }

  /* ── Count pill ── */
  .bl-count {
    max-width: 1200px;
    margin: 0 auto 20px;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .bl-count-text {
    font-size: 12px;
    font-weight: 600;
    letter-spacing: .08em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .bl-count-line { flex: 1; height: 1px; background: var(--border); }

  /* ── Grid ── */
  .bl-grid {
    max-width: 1200px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 24px;
  }

  /* ── Book card ── */
  .bl-card {
    background: var(--card-bg);
    border: 1px solid var(--border);
    border-radius: 16px;
    overflow: hidden;
    text-decoration: none;
    color: inherit;
    display: flex;
    flex-direction: column;
    box-shadow: var(--shadow-card);
    transition: transform .22s cubic-bezier(.22,.68,0,1.2), box-shadow .22s ease;
    animation: fadeUp .5s cubic-bezier(.22,.68,0,1.2) both;
  }
  .bl-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 14px 40px rgba(15,17,23,.14);
  }

  /* book cover */
  .bl-cover {
    aspect-ratio: 2/3;
    width: 100%;
    background: var(--cream);
    overflow: hidden;
    position: relative;
    flex-shrink: 0;
  }
  .bl-cover img {
    width: 100%; height: 100%;
    object-fit: cover;
    object-position: center;
    transition: transform .4s ease;
  }
  .bl-card:hover .bl-cover img { transform: scale(1.06); }

  /* placeholder cover */
  .bl-cover-placeholder {
    width: 100%; height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
    background: linear-gradient(145deg, var(--cream) 0%, #ede4d5 100%);
    color: var(--muted);
    padding: 16px;
    text-align: center;
  }
  .bl-cover-placeholder-title {
    font-family: 'Playfair Display', serif;
    font-size: 12px;
    font-style: italic;
    color: var(--muted);
    line-height: 1.4;
    margin-top: 6px;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
  }

  /* borrowed overlay */
  .bl-borrowed-badge {
    position: absolute;
    top: 10px; right: 10px;
    background: rgba(15,17,23,.75);
    color: #fff;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: .1em;
    text-transform: uppercase;
    padding: 4px 10px;
    border-radius: 20px;
    backdrop-filter: blur(4px);
  }

  /* card body */
  .bl-card-body {
    padding: 16px 16px 18px;
    display: flex;
    flex-direction: column;
    flex: 1;
  }
  .bl-category {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: .14em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 5px;
  }
  .bl-book-title {
    font-family: 'Playfair Display', serif;
    font-size: 15px;
    font-weight: 600;
    color: var(--ink);
    line-height: 1.3;
    margin-bottom: 3px;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }
  .bl-book-author {
    font-size: 12px;
    color: var(--muted);
    margin-bottom: 14px;
    flex: 1;
  }
  .bl-availability {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 11px;
    font-weight: 600;
    padding: 4px 10px;
    border-radius: 20px;
    align-self: flex-start;
  }
  .bl-availability-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    flex-shrink: 0;
  }
  .bl-availability.avail  { background: #eaf6ef; color: #1f6b41; }
  .bl-availability.unavail{ background: #f3f3f3; color: #555; }
  .bl-availability.avail .bl-availability-dot  { background: #2d7d52; }
  .bl-availability.unavail .bl-availability-dot{ background: #aaa; }

  /* ── States ── */
  .bl-loader {
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 100px 0;
    gap: 14px;
    color: var(--muted);
  }
  .bl-spinner {
    width: 36px; height: 36px;
    border: 3px solid var(--border);
    border-top-color: var(--accent);
    border-radius: 50%;
    animation: spin .7s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  .bl-loader-text { font-size: 13px; letter-spacing: .06em; }

  .bl-empty {
    max-width: 1200px;
    margin: 0 auto;
    background: var(--card-bg);
    border: 1.5px dashed var(--border);
    border-radius: 20px;
    padding: 80px 24px;
    text-align: center;
    color: var(--muted);
  }
  .bl-empty-icon {
    width: 64px; height: 64px;
    border-radius: 16px;
    background: var(--cream);
    display: flex; align-items: center; justify-content: center;
    margin: 0 auto 16px;
    border: 1px solid var(--border);
    color: var(--muted);
  }
  .bl-empty-title {
    font-family: 'Playfair Display', serif;
    font-size: 18px;
    font-weight: 600;
    color: var(--ink);
    margin-bottom: 6px;
  }
  .bl-empty-sub { font-size: 13px; }

  @media (max-width: 640px) {
    .bl-root { padding: 32px 14px 60px; }
    .bl-grid { grid-template-columns: repeat(2, 1fr); gap: 14px; }
    .bl-header { flex-direction: column; align-items: flex-start; }
  }
`;
if (!document.querySelector('[data-bl-style]')) {
  style.setAttribute('data-bl-style', '1');
  document.head.appendChild(style);
}

// ─── Component ──────────────────────────────────────────────────────────────────
const BookListing = () => {
  const { user } = useContext(AuthContext);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchBooks = async (keyword = '') => {
    setLoading(true);
    try {
      const res = await api.get(`/books?keyword=${keyword}`);
      setBooks(res.data);
    } catch (error) {
      console.error('Failed to fetch books', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBooks(); }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchBooks(searchTerm);
  };

  const handleClear = () => {
    setSearchTerm('');
    fetchBooks('');
  };

  return (
    <div className="bl-root">

      {/* ── Header ── */}
      <div className="bl-header fadeUp">
        <div>
          <p className="bl-eyebrow">Collection</p>
          <h1 className="bl-title">Library Catalogue</h1>
          <p className="bl-subtitle">Browse and discover our available books.</p>
        </div>
        {user?.role === 'Admin' && (
          <Link to="/books/new" className="bl-add-btn">
            <Plus /> Add New Book
          </Link>
        )}
      </div>

      {/* ── Search ── */}
      <div className="bl-search-wrap fadeUp delay-1">
        <form className="bl-search-form" onSubmit={handleSearch}>
          <Search className="bl-search-icon" />
          <input
            className="bl-search-input"
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by title, author, or category…"
          />
          {searchTerm && (
            <button type="button" className="bl-search-clear" onClick={handleClear}>
              <X size={14} />
            </button>
          )}
          <div className="bl-search-divider" />
          <button type="submit" className="bl-search-btn">Search</button>
        </form>
      </div>

      {/* ── Content ── */}
      {loading ? (
        <div className="bl-loader">
          <div className="bl-spinner" />
          <p className="bl-loader-text">Browsing the shelves…</p>
        </div>
      ) : books.length === 0 ? (
        <div className="bl-empty fadeUp delay-2">
          <div className="bl-empty-icon"><BookOpen size={26} /></div>
          <p className="bl-empty-title">No books found</p>
          <p className="bl-empty-sub">Try adjusting your search to find what you're looking for.</p>
        </div>
      ) : (
        <>
          <div className="bl-count fadeUp delay-2">
            <span className="bl-count-text">{books.length} title{books.length !== 1 ? 's' : ''}</span>
            <div className="bl-count-line" />
          </div>

          <div className="bl-grid">
            {books.map((book, i) => (
              <Link
                key={book._id}
                to={`/books/${book._id}`}
                className="bl-card"
                style={{ animationDelay: `${.15 + i * .04}s` }}
              >
                {/* Cover */}
                <div className="bl-cover">
                  {book.imageUrl ? (
                    <img src={book.imageUrl} alt={book.title} />
                  ) : (
                    <div className="bl-cover-placeholder">
                      <BookOpen size={28} />
                      <p className="bl-cover-placeholder-title">{book.title}</p>
                    </div>
                  )}
                  {!book.availability && (
                    <span className="bl-borrowed-badge">Borrowed</span>
                  )}
                </div>

                {/* Info */}
                <div className="bl-card-body">
                  {book.category && <p className="bl-category">{book.category}</p>}
                  <h3 className="bl-book-title">{book.title}</h3>
                  <p className="bl-book-author">by {book.author}</p>
                  <span className={`bl-availability ${book.availability ? 'avail' : 'unavail'}`}>
                    <span className="bl-availability-dot" />
                    {book.availability ? 'Available' : 'Unavailable'}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default BookListing;