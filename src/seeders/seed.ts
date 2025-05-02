// src/seed.ts
import mongoose from 'mongoose';
import { seedRole } from './roleSeeder';
import { seedUser } from './userSeeder';
import connectDB from '../config/db';

async function main() {
  // Connect to the database
  await connectDB();
  console.log('Connected to the database.');

  const role = await seedRole();
  await seedUser(role._id);

  await mongoose.disconnect();
  console.log('Seeding completed.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
