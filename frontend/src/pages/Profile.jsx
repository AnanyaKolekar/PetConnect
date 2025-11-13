import { useAuth } from '../context/AuthContext.jsx';
import BackButton from '../components/BackButton.jsx';

const Profile = () => {
  const { user } = useAuth();

  if (!user) {
    return null;
  }

  return (
    <section className="mx-auto max-w-3xl space-y-8">
      <BackButton className="mb-4" />
      <header className="rounded-3xl bg-white/80 p-8 shadow-soft backdrop-blur">
        <h1 className="text-3xl font-bold text-secondary">Profile Overview</h1>
        <p className="mt-2 text-sm text-slate-500">
          Manage your account details and learn more about your role within PetConnect.
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="card space-y-4">
          <h2 className="text-lg font-semibold text-secondary">Account Details</h2>
          <div className="space-y-2 text-sm text-slate-600">
            <p>
              <span className="font-semibold text-secondary">Name:</span> {user.name}
            </p>
            <p>
              <span className="font-semibold text-secondary">Email:</span> {user.email}
            </p>
            <p>
              <span className="font-semibold text-secondary">Role:</span>{' '}
              {user.role === 'seller' ? 'Seller' : user.role === 'admin' ? 'Admin' : 'Adopter'}
            </p>
          </div>
        </div>
        <div className="card space-y-4">
          <h2 className="text-lg font-semibold text-secondary">Next Steps</h2>
          <p className="text-sm text-slate-600">
            {user.role === 'seller'
              ? 'List new pets, update adoption statuses, and respond to adopter inquiries promptly.'
              : 'Browse available pets, save your favorites, and reach out to sellers for more details.'}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Profile;

