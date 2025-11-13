import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import { useAuth } from '../context/AuthContext.jsx';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const menuRef = useRef(null);

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate('/login');
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [{ label: 'Home', to: '/' }];

  if (user?.role === 'seller') {
    navLinks.push(
      { label: 'Dashboard', to: '/seller-dashboard' },
      { label: 'Add Pet', to: '/add-pet' }
    );
  } else if (user) {
    navLinks.push(
      { label: 'Dashboard', to: '/adopter-dashboard' },
      { label: 'Favorites', to: '/favorites' }
    );
  }

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="text-2xl font-bold text-sky-600">
          PetConnect
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-secondary">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`transition hover:text-skybright ${
                location.pathname === link.to ? 'text-skybright' : 'text-secondary'
              }`}
            >
              {link.label}
            </Link>
          ))}

          {isAuthenticated ? (
            <div
              className="relative"
              ref={menuRef}
            >
              <button
                type="button"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-skybright to-skydark text-lg font-semibold text-white shadow-glow"
                onClick={() => setIsOpen((prev) => !prev)}
                aria-label="User menu"
              >
                {user?.name?.charAt(0).toUpperCase()}
              </button>
              {isOpen && (
                <div className="absolute right-0 mt-3 w-44 rounded-2xl border border-white/60 bg-white/95 p-3 text-sm shadow-soft">
                  <p className="mb-2 truncate text-slate-500">{user?.email}</p>
                  <Link
                    to="/profile"
                    className="block rounded-xl px-3 py-2 text-secondary transition hover:bg-skysoft"
                    onClick={() => setIsOpen(false)}
                  >
                    Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="mt-2 w-full rounded-xl bg-gradient-to-r from-skybright to-skydark px-3 py-2 font-semibold text-white shadow-glow transition hover:from-skydark hover:to-skybright"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className="btn-secondary">
                Login
              </Link>
              <Link to="/register" className="btn-primary">
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;

