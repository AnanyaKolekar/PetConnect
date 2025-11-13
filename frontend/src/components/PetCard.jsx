import { Link } from 'react-router-dom';

import { assetsBaseUrl } from '../api/axiosInstance.jsx';

const formatSize = (size) => {
  if (!size) return null;
  return size.charAt(0).toUpperCase() + size.slice(1);
};

const PetCard = ({ pet, showFavorite = false, isFavorite = false, onToggleFavorite }) => {
  const imageSrc = pet.image
    ? pet.image.startsWith('http')
      ? pet.image
      : `${assetsBaseUrl}${pet.image.startsWith('/') ? pet.image : `/${pet.image}`}`
    : null;

  const formattedSize = formatSize(pet.size);

  const handleFavoriteClick = (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (onToggleFavorite) {
      onToggleFavorite(pet);
    }
  };

  return (
    <article className="card space-y-4 border border-white/60 transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-52 w-full overflow-hidden rounded-2xl bg-skysoft">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={pet.name}
            className="h-full w-full object-cover transition duration-500 hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-slate-400">
            No Image
          </div>
        )}
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-sky-600 shadow-sm">
          {pet.status}
        </span>
        {showFavorite && (
          <button
            type="button"
            onClick={handleFavoriteClick}
            aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            aria-pressed={isFavorite}
            className="group absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-red-500 shadow-sm transition hover:scale-105 hover:bg-white"
          >
            <svg
              className="h-5 w-5 transition group-hover:scale-110"
              viewBox="0 0 24 24"
              fill={isFavorite ? '#EF4444' : 'none'}
              stroke="#EF4444"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 21s-6.16-3.553-9.193-7.24C.89 11.143 1.17 7.88 3.6 5.83 6.03 3.782 9.32 4.668 12 7.545c2.68-2.877 5.97-3.763 8.4-1.715 2.43 2.049 2.71 5.313.793 7.93C18.16 17.447 12 21 12 21z" />
            </svg>
          </button>
        )}
      </div>
      <div className="space-y-3">
        <header>
          <h3 className="text-xl font-semibold text-secondary">{pet.name}</h3>
          <p className="text-sm text-slate-500">
            {pet.breed || pet.type} · {pet.age} {pet.age === 1 ? 'year' : 'years'}
            {formattedSize ? ` · ${formattedSize}` : ''}
          </p>
        </header>
        <p className="text-sm text-slate-600">
          {pet.description?.length > 120
            ? `${pet.description.slice(0, 117)}...`
            : pet.description}
        </p>
        <footer className="flex items-center justify-between text-sm text-slate-500">
          <span>{pet.location || 'Unknown location'}</span>
          <Link to={`/pets/${pet._id}`} className="text-skybright transition hover:text-skydark">
            View Details
          </Link>
        </footer>
      </div>
    </article>
  );
};

export default PetCard;

