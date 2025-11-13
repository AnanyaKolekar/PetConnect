import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import apiClient from '../api/axiosInstance.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import PetCard from '../components/PetCard.jsx';
import BackButton from '../components/BackButton.jsx';

const SellerDashboard = () => {
  const { user } = useAuth();
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteError, setDeleteError] = useState('');
  const [petToDelete, setPetToDelete] = useState(null);
  const [deletingPetId, setDeletingPetId] = useState(null);

  useEffect(() => {
    const fetchMyPets = async () => {
      try {
        const { data } = await apiClient.get('/pets', {
          params: {
            owner: user?._id,
          },
        });
        setPets(data);
      } catch (err) {
        setError('Unable to load your listings right now.');
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchMyPets();
    }
  }, [user]);

  if (!user) {
    return null;
  }

  const handleDeletePrompt = (pet) => {
    setDeleteError('');
    setPetToDelete(pet);
  };

  const handleCancelDelete = () => {
    setPetToDelete(null);
    setDeleteError('');
  };

  const handleConfirmDelete = async () => {
    if (!petToDelete) return;

    setDeletingPetId(petToDelete._id);
    setDeleteError('');

    try {
      await apiClient.delete(`/pets/${petToDelete._id}`, {
        headers: user?.token ? { Authorization: `Bearer ${user.token}` } : undefined,
      });

      setPets((prevPets) => prevPets.filter((pet) => pet._id !== petToDelete._id));
      setPetToDelete(null);
    } catch (err) {
      const message =
        err?.response?.data?.message || 'Unable to delete this pet. Please try again.';
      setDeleteError(message);
    } finally {
      setDeletingPetId(null);
    }
  };

  return (
    <section className="space-y-8">
      <BackButton className="mb-4" />
      <header className="rounded-3xl bg-gradient-to-r from-sky-100 via-white to-sky-50 p-8 shadow-soft">
        <h1 className="text-3xl font-bold text-sky-700">Welcome back, {user?.name}</h1>
        <p className="mt-2 text-sm text-slate-600">
          Manage your pet listings, track adoption status, and keep your profile up to date.
        </p>
        <Link to="/add-pet" className="mt-4 inline-flex items-center btn-primary">
          Add a New Pet
        </Link>
      </header>

      {loading && <p className="text-sm text-slate-500">Loading your pets...</p>}
      {error && <p className="text-sm text-red-500">{error}</p>}

      {!loading && !error && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pets.length > 0 ? (
            pets.map((pet) => (
              <div key={pet._id} className="space-y-3">
                <PetCard pet={pet} />
                {user.role === 'seller' && (
                  <button
                    type="button"
                    onClick={() => handleDeletePrompt(pet)}
                    className="w-full rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                  >
                    Delete
                  </button>
                )}
              </div>
            ))
          ) : (
            <p className="text-sm text-slate-500">
              You haven&apos;t listed any pets yet. Click &quot;Add a New Pet&quot; to get started.
            </p>
          )}
        </div>
      )}

      {petToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-6">
          <div className="w-full max-w-md space-y-6 rounded-3xl bg-white p-8 shadow-2xl">
            <div className="space-y-2">
              <h2 className="text-xl font-semibold text-secondary">Delete pet listing?</h2>
              <p className="text-sm text-slate-600">
                Are you sure you want to delete this pet? This action cannot be undone.
              </p>
            </div>
          {deleteError && (
            <p className="text-sm text-red-500">{deleteError}</p>
          )}
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={handleCancelDelete}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                disabled={Boolean(deletingPetId)}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 disabled:cursor-not-allowed disabled:opacity-70"
                disabled={Boolean(deletingPetId)}
              >
                {deletingPetId === petToDelete._id ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default SellerDashboard;

