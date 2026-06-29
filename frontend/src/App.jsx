import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import BookListing from './pages/BookListing';
import BookDetails from './pages/BookDetails';
import BookForm from './pages/BookForm';

function App() {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return <div className="flex h-screen items-center justify-center">Loading...</div>;
  }

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        {user && <Navbar />}
        <main className="flex-grow">
          <Routes>
            <Route path="/login" element={!user ? <Login /> : <Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/login" />} />
            <Route path="/books" element={user ? <BookListing /> : <Navigate to="/login" />} />
            <Route path="/books/new" element={user?.role === 'Admin' ? <BookForm /> : <Navigate to="/books" />} />
            <Route path="/books/edit/:id" element={user?.role === 'Admin' ? <BookForm /> : <Navigate to="/books" />} />
            <Route path="/books/:id" element={user ? <BookDetails /> : <Navigate to="/login" />} />
            <Route path="/" element={<Navigate to={user ? "/dashboard" : "/login"} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
