import bcrypt from 'bcryptjs';

const users = [
  {
    name: 'Admin User',
    email: 'admin@petconnect.com',
    password: bcrypt.hashSync('password123', 10),
    role: 'admin',
  },
  {
    name: 'Alice Adopter',
    email: 'alice@petconnect.com',
    password: bcrypt.hashSync('password123', 10),
    role: 'adopter',
  },
  {
    name: 'Sam Seller',
    email: 'sam@petconnect.com',
    password: bcrypt.hashSync('password123', 10),
    role: 'seller',
  },
];

export default users;

