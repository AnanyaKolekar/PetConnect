import { Link } from 'react-router-dom';

import BackButton from '../components/BackButton.jsx';

const AccessDenied = () => {
  return (
    <section className="mx-auto max-w-md space-y-6 rounded-2xl bg-white/80 p-10 text-center shadow-soft backdrop-blur">
      <div className="text-left">
        <BackButton className="mb-4" />
      </div>
      <div>
        <h1 className="text-3xl font-bold text-sky-600">Access Denied</h1>
        <p className="mt-4 text-sm text-slate-600">
          You don&apos;t have permission to view this page. Please return to the dashboard or home.
        </p>
        <div className="mt-6 flex justify-center gap-4 text-sm font-semibold">
          <Link to="/" className="btn-primary">
            Go Home
          </Link>
          <Link to="/login" className="btn-secondary">
            Switch Account
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AccessDenied;

