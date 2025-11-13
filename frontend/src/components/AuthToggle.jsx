import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

const tabs = [
  { label: 'Login', to: '/login' },
  { label: 'Register', to: '/register' },
];

const AuthToggle = () => {
  const location = useLocation();
  const [hovered, setHovered] = useState(null);

  const activePath = hovered || location.pathname;

  return (
    <div className="tab-slider flex items-center gap-2">
      {tabs.map((tab) => {
        const isActive = activePath === tab.to;
        const isSelected = location.pathname === tab.to;

        return (
          <Link
            key={tab.to}
            to={tab.to}
            className="relative flex-1"
            onMouseEnter={() => setHovered(tab.to)}
            onMouseLeave={() => setHovered(null)}
          >
            {isActive && (
              <motion.div
                layoutId="auth-pill"
                className="absolute inset-0 z-0 rounded-full bg-gradient-to-r from-orange-400 to-orange-500 shadow-soft"
                transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              />
            )}
            <span
              className={`tab-pill ${isSelected ? 'text-white' : 'hover:text-orange-500'}`}
            >
              {tab.label}
            </span>
          </Link>
        );
      })}
    </div>
  );
};

export default AuthToggle;

