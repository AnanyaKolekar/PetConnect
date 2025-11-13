import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import LoginForm from '../components/LoginForm.jsx';
import AuthToggle from '../components/AuthToggle.jsx';
import BackButton from '../components/BackButton.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const Login = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      navigate(user.role === 'seller' ? '/seller-dashboard' : '/adopter-dashboard', {
        replace: true,
      });
    }
  }, [user, navigate]);

  const handleSuccess = (data) => {
    navigate(data.role === 'seller' ? '/seller-dashboard' : '/adopter-dashboard', {
      replace: true,
    });
  };

  return (
    <section className="mx-auto max-w-2xl rounded-3xl bg-white/80 p-10 shadow-soft backdrop-blur">
      <BackButton className="mb-6" />
      <div className="mx-auto max-w-md space-y-6">
        <AuthToggle />
        <header className="text-center">
          <h1 className="text-3xl font-bold text-secondary">Welcome back</h1>
          <p className="mt-2 text-sm text-slate-600">
            Log in to manage your listings and connect with pet lovers.
          </p>
        </header>

        <LoginForm onSuccess={handleSuccess} />

        <p className="text-center text-sm text-slate-500">
          New to PetConnect?{' '}
          <Link to="/register" className="font-semibold text-skybright hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </section>
  );
};

export default Login;

