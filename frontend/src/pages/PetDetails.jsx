import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

import apiClient, { assetsBaseUrl } from '../api/axiosInstance.jsx';
import BackButton from '../components/BackButton.jsx';

const PetDetails = () => {
  const { id } = useParams();
  const [pet, setPet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPet = async () => {
      try {
        const { data } = await apiClient.get(`/pets/${id}`);
        setPet(data);
      } catch (err) {
        setError('Pet not found or temporarily unavailable.');
      } finally {
        setLoading(false);
      }
    };

    fetchPet();
  }, [id]);

  if (loading) {
    return <p className="text-sm text-slate-500">Loading pet details...</p>;
  }

  if (error) {
    return (
      <div className="space-y-4">
        <BackButton className="mb-2" />
        <p className="text-sm text-red-500">{error}</p>
        <Link to="/" className="text-primary hover:underline">
          Back to pets
        </Link>
      </div>
    );
  }

  if (!pet) {
    return null;
  }

  const imageSrc = pet.image
    ? pet.image.startsWith('http')
      ? pet.image
      : `${assetsBaseUrl}${pet.image.startsWith('/') ? pet.image : `/${pet.image}`}`
    : null;

  return (
    <article className="space-y-6">
      <BackButton className="mb-4" />
      <div className="grid gap-10 rounded-3xl border border-white/70 bg-white/80 p-10 shadow-soft backdrop-blur md:grid-cols-[1.1fr,1fr]">
        <div className="overflow-hidden rounded-3xl border border-white/60 bg-skysoft">
          {imageSrc ? (
            <img src={imageSrc} alt={pet.name} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-80 items-center justify-center text-slate-400">
              No image provided
            </div>
          )}
        </div>
        <div className="space-y-6">
          <div>
            <span className="rounded-full bg-skysoft px-4 py-1 text-xs font-semibold uppercase tracking-wide text-skybright">
              {pet.status}
            </span>
            <h2 className="mt-4 text-4xl font-bold text-secondary">{pet.name}</h2>
          <p className="mt-2 text-sm text-slate-500">
            {pet.breed || pet.type} · {pet.gender} · {pet.age}{' '}
            {pet.age === 1 ? 'year old' : 'years old'}
            {pet.size ? ` · ${pet.size.charAt(0).toUpperCase() + pet.size.slice(1)} size` : ''}
          </p>
          </div>
          <p className="text-sm leading-relaxed text-slate-600">{pet.description}</p>
          <div className="grid gap-4 rounded-2xl border border-white/70 bg-white/90 p-6 text-sm text-slate-600 shadow-soft">
            <p>
              <span className="font-semibold text-secondary">Status:</span> {pet.status}
            </p>
            {pet.size && (
              <p>
                <span className="font-semibold text-secondary">Size:</span>{' '}
                {pet.size.charAt(0).toUpperCase() + pet.size.slice(1)}
              </p>
            )}
            <p>
              <span className="font-semibold text-secondary">Location:</span> {pet.location || 'Unknown'}
            </p>
            <p>
              <span className="font-semibold text-secondary">Price:</span>{' '}
              {pet.price ? `$${pet.price}` : 'No fee'}
            </p>
            {pet.owner && (
              <p>
                <span className="font-semibold text-secondary">Contact:</span>{' '}
                {pet.owner.name} ({pet.owner.email})
              </p>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

export default PetDetails;

