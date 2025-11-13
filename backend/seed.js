import dotenv from 'dotenv';

import connectDB from './config/db.js';
import User from './models/User.js';
import Pet from './models/Pet.js';
import users from './data/sampleUsers.js';
import pets from './data/samplePets.js';

dotenv.config();

const importData = async () => {
  try {
    await connectDB();

    await Pet.deleteMany();
    await User.deleteMany();

    const createdUsers = await User.insertMany(users);
    const adminUser = createdUsers[0]._id;

    const samplePets = pets.map((pet, index) => ({
      ...pet,
      owner: createdUsers[index % createdUsers.length]._id || adminUser,
    }));

    await Pet.insertMany(samplePets);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await connectDB();
    await Pet.deleteMany();
    await User.deleteMany();

    console.log('Data Destroyed!');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

if (process.argv[2] === '-d' || process.argv[2] === '--destroy') {
  destroyData();
} else {
  importData();
}

