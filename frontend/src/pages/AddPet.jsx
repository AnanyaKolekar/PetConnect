import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import AddPetForm from '../components/AddPetForm.jsx';
import BackButton from '../components/BackButton.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const AddPet = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { replace: true });
      return;
    }

    if (user && user.role !== 'seller') {
      navigate('/access-denied', { replace: true });
    }
  }, [isAuthenticated, user, navigate]);

  if (!isAuthenticated || user?.role !== 'seller') {
    return null;
  }

  const handleSuccess = () => {
    navigate('/seller-dashboard');
  };

  return (
    <section className="space-y-6">
      <BackButton className="mb-4" />
      <header className="space-y-2">
        <h1 className="text-3xl font-bold text-secondary">Add a Pet</h1>
        <p className="text-sm text-slate-600">
          Provide details about the pet you wish to list for adoption or sale.
        </p>
      </header>
      <AddPetForm onSuccess={handleSuccess} />
    </section>
  );
};

export default AddPet;

