import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import LoginForm from '../components/LoginForm.jsx';
import AuthToggle from '../components/AuthToggle.jsx';
import BackButton from '../components/BackButton.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const Register = () => {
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
          <h1 className="text-3xl font-bold text-secondary">Join PetConnect</h1>
          <p className="mt-2 text-sm text-slate-600">
            Create an account to list pets, track adoption status, and connect with adopters.
          </p>
        </header>

        <LoginForm mode="register" onSuccess={handleSuccess} />

        <p className="text-center text-sm text-slate-500">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-skybright hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </section>
  );
};

export default Register;

