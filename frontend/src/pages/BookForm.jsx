import { useState, useEffect, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/axios';
import { Loader2, UploadCloud, ArrowLeft, BookOpen, CheckSquare, X } from 'lucide-react';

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
    --shadow-card: 0 4px 32px rgba(15,17,23,.09);
    --error:    #b91c1c;
    --error-bg: #fef2f2;
    --error-border: #fecaca;
  }

  .bf-root * { box-sizing: border-box; }

  .bf-root {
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

  /* ── Back button ── */
  .bf-back {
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
    margin-bottom: 32px;
    transition: color .15s;
    max-width: 700px;
    margin-left: auto;
    margin-right: auto;
    display: flex;
  }
  .bf-back:hover { color: var(--ink); }
  .bf-back svg { width: 15px; height: 15px; }

  /* ── Card ── */
  .bf-card {
    max-width: 700px;
    margin: 0 auto;
    background: var(--card-bg);
    border: 1px solid var(--border);
    border-radius: 20px;
    overflow: hidden;
    box-shadow: var(--shadow-card);
  }

  /* card top stripe */
  .bf-card-stripe {
    height: 4px;
    background: linear-gradient(90deg, var(--accent), #e8934a 60%, var(--accent2));
  }

  .bf-card-inner { padding: 36px 40px 40px; }

  /* ── Header ── */
  .bf-header { margin-bottom: 32px; }
  .bf-eyebrow {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: .18em;
    text-transform: uppercase;
    color: var(--accent);
    margin-bottom: 8px;
  }
  .bf-title {
    font-family: 'Playfair Display', Georgia, serif;
    font-size: clamp(22px, 3vw, 30px);
    font-weight: 700;
    color: var(--ink);
    margin: 0;
    line-height: 1.2;
  }

  /* ornament */
  .bf-ornament {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 24px 0 28px;
  }
  .bf-ornament-line { flex: 1; height: 1px; background: var(--border); }
  .bf-ornament-dot  { width: 5px; height: 5px; border-radius: 50%; background: var(--accent); opacity: .5; }

  /* ── Error ── */
  .bf-error {
    background: var(--error-bg);
    border: 1px solid var(--error-border);
    border-radius: 10px;
    padding: 12px 16px;
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 24px;
    font-size: 13px;
    color: var(--error);
    font-weight: 500;
  }
  .bf-error svg { flex-shrink: 0; }

  /* ── Form grid ── */
  .bf-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px 24px;
  }
  .bf-full { grid-column: 1 / -1; }

  /* ── Field ── */
  .bf-field { display: flex; flex-direction: column; gap: 6px; }
  .bf-label {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: .1em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .bf-input {
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    color: var(--ink);
    background: var(--parchment);
    border: 1.5px solid var(--border);
    border-radius: 10px;
    padding: 11px 14px;
    outline: none;
    transition: border-color .18s, box-shadow .18s, background .18s;
    width: 100%;
  }
  .bf-input::placeholder { color: #b8afa6; }
  .bf-input:focus {
    border-color: var(--accent);
    background: #fff;
    box-shadow: 0 0 0 3px rgba(200,105,42,.12);
  }

  /* ── Availability toggle ── */
  .bf-avail-wrap {
    background: var(--parchment);
    border: 1.5px solid var(--border);
    border-radius: 12px;
    padding: 16px 18px;
    display: flex;
    align-items: center;
    gap: 14px;
    cursor: pointer;
    transition: border-color .18s, background .18s;
  }
  .bf-avail-wrap:hover { border-color: var(--accent); background: #fff; }
  .bf-avail-wrap input[type="checkbox"] { display: none; }
  .bf-avail-check {
    width: 22px; height: 22px;
    border-radius: 6px;
    border: 2px solid var(--border);
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
    transition: background .18s, border-color .18s;
    background: #fff;
  }
  .bf-avail-check.checked {
    background: var(--accent);
    border-color: var(--accent);
    color: #fff;
  }
  .bf-avail-text-title {
    font-size: 14px;
    font-weight: 600;
    color: var(--ink);
    margin-bottom: 2px;
  }
  .bf-avail-text-sub { font-size: 12px; color: var(--muted); }

  /* ── Upload zone ── */
  .bf-upload-zone {
    border: 2px dashed var(--border);
    border-radius: 14px;
    padding: 32px 24px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
    cursor: pointer;
    text-align: center;
    transition: border-color .18s, background .18s;
    background: var(--parchment);
    position: relative;
  }
  .bf-upload-zone:hover {
    border-color: var(--accent);
    background: #fdf5ee;
  }
  .bf-upload-zone.has-file {
    border-color: var(--accent);
    background: #fdf5ee;
  }
  .bf-upload-icon-wrap {
    width: 52px; height: 52px;
    border-radius: 14px;
    background: var(--cream);
    border: 1px solid var(--border);
    display: flex; align-items: center; justify-content: center;
    color: var(--accent);
  }
  .bf-upload-label {
    font-size: 13px;
    font-weight: 600;
    color: var(--ink);
    margin-bottom: 2px;
  }
  .bf-upload-sub {
    font-size: 12px;
    color: var(--muted);
  }
  .bf-upload-file-name {
    font-size: 12px;
    font-weight: 600;
    color: var(--accent);
    background: rgba(200,105,42,.1);
    border-radius: 20px;
    padding: 3px 12px;
    margin-top: 4px;
  }

  /* ── Footer ── */
  .bf-footer {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 12px;
    padding-top: 28px;
    margin-top: 28px;
    border-top: 1px solid var(--border);
  }
  .bf-btn-cancel {
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 600;
    color: var(--muted);
    background: none;
    border: 1.5px solid var(--border);
    border-radius: 10px;
    padding: 10px 22px;
    cursor: pointer;
    transition: color .15s, border-color .15s;
  }
  .bf-btn-cancel:hover { color: var(--ink); border-color: #b8afa6; }
  .bf-btn-submit {
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 600;
    color: #fff;
    background: var(--ink);
    border: none;
    border-radius: 10px;
    padding: 10px 28px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    transition: background .18s, transform .18s;
  }
  .bf-btn-submit:hover:not(:disabled) { background: #2a2f3d; transform: translateY(-1px); }
  .bf-btn-submit:disabled { opacity: .55; cursor: not-allowed; }

  /* ── Loading screen ── */
  .bf-loading {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: var(--parchment);
    font-family: 'DM Sans', sans-serif;
    gap: 14px;
  }
  .bf-loading-spinner {
    width: 36px; height: 36px;
    border: 3px solid var(--border);
    border-top-color: var(--accent);
    border-radius: 50%;
    animation: spin .7s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  .bf-loading-text { font-size: 13px; color: var(--muted); letter-spacing: .06em; }

  @media (max-width: 600px) {
    .bf-root { padding: 28px 14px 60px; }
    .bf-card-inner { padding: 24px 20px 28px; }
    .bf-grid { grid-template-columns: 1fr; }
    .bf-full { grid-column: 1; }
    .bf-footer { flex-direction: column-reverse; }
    .bf-btn-cancel, .bf-btn-submit { width: 100%; justify-content: center; }
  }
`;
if (!document.querySelector('[data-bf-style]')) {
  style.setAttribute('data-bf-style', '1');
  document.head.appendChild(style);
}

// ─── Component ──────────────────────────────────────────────────────────────────
const BookForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const isEditMode = !!id;

  const [formData, setFormData] = useState({
    title: '', author: '', category: '', isbn: '', availability: true,
  });
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(isEditMode);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user?.role !== 'Admin') { navigate('/dashboard'); return; }
    if (isEditMode) {
      const fetchBook = async () => {
        try {
          const res = await api.get(`/books/${id}`);
          setFormData({
            title: res.data.title, author: res.data.author,
            category: res.data.category, isbn: res.data.isbn || '',
            availability: res.data.availability,
          });
        } catch {
          setError('Failed to fetch book details.');
        } finally {
          setLoading(false);
        }
      };
      fetchBook();
    }
  }, [id, isEditMode, navigate, user]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
  };

  const handleFileChange = (e) => {
    if (e.target.files[0]) setImageFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitLoading(true);
    setError(null);
    const submitData = new FormData();
    submitData.append('title', formData.title);
    submitData.append('author', formData.author);
    submitData.append('category', formData.category);
    submitData.append('isbn', formData.isbn);
    if (isEditMode) submitData.append('availability', formData.availability);
    if (imageFile) submitData.append('image', imageFile);
    try {
      if (isEditMode) {
        await api.put(`/books/${id}`, submitData, { headers: { 'Content-Type': 'multipart/form-data' } });
      } else {
        await api.post('/books', submitData, { headers: { 'Content-Type': 'multipart/form-data' } });
      }
      navigate('/books');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save book.');
    } finally {
      setSubmitLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bf-loading">
        <div className="bf-loading-spinner" />
        <p className="bf-loading-text">Loading book details…</p>
      </div>
    );
  }

  return (
    <div className="bf-root">

      {/* ── Back ── */}
      <button className="bf-back fadeUp" onClick={() => navigate('/books')}>
        <ArrowLeft /> Back to Catalogue
      </button>

      {/* ── Card ── */}
      <div className="bf-card fadeUp delay-1">
        <div className="bf-card-stripe" />
        <div className="bf-card-inner">

          {/* Header */}
          <div className="bf-header">
            <p className="bf-eyebrow">{isEditMode ? 'Editing entry' : 'New entry'}</p>
            <h1 className="bf-title">
              {isEditMode ? 'Edit Book Details' : 'Add New Book'}
            </h1>
          </div>

          <div className="bf-ornament">
            <div className="bf-ornament-line" />
            <div className="bf-ornament-dot" />
            <div className="bf-ornament-line" />
          </div>

          {/* Error */}
          {error && (
            <div className="bf-error">
              <X size={16} />
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <div className="bf-grid">

              {/* Title */}
              <div className="bf-field bf-full">
                <label className="bf-label">Book Title *</label>
                <input
                  className="bf-input"
                  type="text"
                  name="title"
                  required
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. The Great Gatsby"
                />
              </div>

              {/* Author */}
              <div className="bf-field">
                <label className="bf-label">Author *</label>
                <input
                  className="bf-input"
                  type="text"
                  name="author"
                  required
                  value={formData.author}
                  onChange={handleChange}
                  placeholder="e.g. F. Scott Fitzgerald"
                />
              </div>

              {/* Category */}
              <div className="bf-field">
                <label className="bf-label">Category *</label>
                <input
                  className="bf-input"
                  type="text"
                  name="category"
                  required
                  value={formData.category}
                  onChange={handleChange}
                  placeholder="e.g. Fiction"
                />
              </div>

              {/* ISBN */}
              <div className="bf-field">
                <label className="bf-label">ISBN Code</label>
                <input
                  className="bf-input"
                  type="text"
                  name="isbn"
                  value={formData.isbn}
                  onChange={handleChange}
                  placeholder="978-3-16-148410-0"
                />
              </div>

              {/* Availability (edit only) */}
              {isEditMode && (
                <div className="bf-field">
                  <label className="bf-label">Availability</label>
                  <label
                    className="bf-avail-wrap"
                    onClick={() => setFormData(f => ({ ...f, availability: !f.availability }))}
                  >
                    <input type="checkbox" name="availability" checked={formData.availability} onChange={handleChange} />
                    <div className={`bf-avail-check ${formData.availability ? 'checked' : ''}`}>
                      {formData.availability && <CheckSquare size={13} />}
                    </div>
                    <div>
                      <p className="bf-avail-text-title">Available for issue</p>
                      <p className="bf-avail-text-sub">Uncheck if lost or damaged.</p>
                    </div>
                  </label>
                </div>
              )}

              {/* Upload */}
              <div className={`bf-field ${isEditMode ? '' : 'bf-full'}`}
                   style={isEditMode ? { gridColumn: '1 / -1' } : {}}>
                <label className="bf-label">Cover Image <span style={{ fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>(optional)</span></label>
                <div
                  className={`bf-upload-zone ${imageFile ? 'has-file' : ''}`}
                  onClick={() => document.getElementById('bf-file-input').click()}
                >
                  <input
                    id="bf-file-input"
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={handleFileChange}
                  />
                  <div className="bf-upload-icon-wrap">
                    {imageFile ? <BookOpen size={22} /> : <UploadCloud size={22} />}
                  </div>
                  <p className="bf-upload-label">
                    {imageFile ? 'File selected' : 'Click to upload cover'}
                  </p>
                  <p className="bf-upload-sub">PNG, JPG, WEBP — up to 5 MB</p>
                  {imageFile && (
                    <span className="bf-upload-file-name">{imageFile.name}</span>
                  )}
                </div>
              </div>

            </div>

            {/* Footer */}
            <div className="bf-footer">
              <button type="button" className="bf-btn-cancel" onClick={() => navigate(-1)}>
                Cancel
              </button>
              <button type="submit" className="bf-btn-submit" disabled={submitLoading}>
                {submitLoading && <Loader2 size={15} className="animate-spin" />}
                {isEditMode ? 'Save Changes' : 'Add Book'}
              </button>
            </div>
          </form>

        </div>
      </div>
    </div>
  );
};

export default BookForm;