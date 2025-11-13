import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import PetDetails from './pages/PetDetails.jsx';
import AddPet from './pages/AddPet.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import SellerDashboard from './pages/SellerDashboard.jsx';
import AdopterDashboard from './pages/AdopterDashboard.jsx';
import Favorites from './pages/Favorites.jsx';
import Profile from './pages/Profile.jsx';
import AccessDenied from './pages/AccessDenied.jsx';
import ProtectedRoute from './routes/ProtectedRoute.jsx';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pets/:id" element={<PetDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/access-denied" element={<AccessDenied />} />

          <Route element={<ProtectedRoute roles={['seller']} />}>
            <Route path="/add-pet" element={<AddPet />} />
            <Route path="/seller-dashboard" element={<SellerDashboard />} />
          </Route>

          <Route element={<ProtectedRoute roles={['adopter']} />}>
            <Route path="/adopter-dashboard" element={<AdopterDashboard />} />
            <Route path="/favorites" element={<Favorites />} />
          </Route>

          <Route element={<ProtectedRoute roles={['seller', 'adopter', 'admin']} />}>
            <Route path="/profile" element={<Profile />} />
          </Route>
        </Routes>
      </main>
    </div>
  );
}

export default App;

