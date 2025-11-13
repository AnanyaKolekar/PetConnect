import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import PetCard from '../components/PetCard.jsx';
import apiClient from '../api/axiosInstance.jsx';

const Home = () => {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPets = async () => {
      try {
        const { data } = await apiClient.get('/pets');
        setPets(data);
      } catch (err) {
        setError('Unable to load pets at this time.');
      } finally {
        setLoading(false);
      }
    };

    fetchPets();
  }, []);

  const spotlightPet = pets[0];

  return (
    <section className="space-y-12">
      <div className="relative overflow-hidden rounded-3xl border border-white/60 bg-white/70 p-10 shadow-soft">
        <div className="grid gap-10 lg:grid-cols-[1.2fr,1fr]">
          <div>
            <span className="inline-flex items-center rounded-full bg-skysoft px-4 py-1 text-xs font-semibold uppercase tracking-wide text-skybright">
              Adopt • Care • Connect
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-tight text-secondary sm:text-5xl">
              Give every pet a chance to find their forever home.
            </h1>
            <p className="mt-4 max-w-xl text-base text-slate-600">
              PetConnect brings adopters and responsible sellers together with transparent listings,
              quick messaging, and trusted profiles. Discover loving companions ready to join your
              family today.
            </p>
            <div className="mt-8 flex flex-wrap gap-4 text-sm font-semibold">
              <Link to="/adopter-dashboard" className="btn-primary">
                Explore Pets
              </Link>
              <Link to="/seller-dashboard" className="btn-secondary">
                Manage Listings
              </Link>
            </div>
          </div>
          <div className="relative flex items-center justify-center">
            <div className="h-64 w-64 rounded-full bg-gradient-to-br from-skybright/30 to-white blur-2xl"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              {spotlightPet ? (
                <div className="card w-full max-w-xs text-center">
                  <h3 className="text-lg font-semibold text-secondary">Pet Spotlight</h3>
                  <p className="mt-2 text-sm text-slate-500">
                    {spotlightPet.description?.slice(0, 120) ||
                      'Say hello to our featured friend ready for a loving home.'}
                  </p>
                  <Link
                    to={`/pets/${spotlightPet._id}`}
                    className="mt-4 inline-flex items-center btn-secondary"
                  >
                    Meet {spotlightPet.name}
                  </Link>
                </div>
              ) : (
                <div className="card w-full max-w-xs text-center">
                  <h3 className="text-lg font-semibold text-secondary">Pet Spotlight</h3>
                  <p className="mt-2 text-sm text-slate-500">
                    Check back soon to see our featured companion waiting to be adopted.
                  </p>
                  <span className="mt-4 inline-flex items-center rounded-full bg-skysoft px-4 py-2 text-xs font-semibold text-skybright">
                    Coming Soon
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {loading && <p className="text-sm text-slate-500">Loading pets...</p>}
      {error && <p className="text-sm text-red-500">{error}</p>}

      {!loading && !error && (
        <div className="grid gap-8 lg:grid-cols-3">
          {pets.length > 0 ? (
            pets.map((pet) => <PetCard key={pet._id} pet={pet} />)
          ) : (
            <p className="text-sm text-slate-500">No pets available yet.</p>
          )}
        </div>
      )}
    </section>
  );
};

export default Home;

