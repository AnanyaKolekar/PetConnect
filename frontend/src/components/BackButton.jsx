import { useNavigate } from 'react-router-dom';

const BackButton = ({ label = 'Back', className = '' }) => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(-1)}
      type="button"
      className={`btn-back inline-flex items-center gap-2 ${className}`}
    >
      <span aria-hidden="true">←</span>
      {label}
    </button>
  );
};

export default BackButton;

