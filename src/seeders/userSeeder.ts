// src/seeders/userSeeder.ts
import { User } from '../models/User';
import { Types } from 'mongoose';

export async function seedUser(superAdminRoleId: Types.ObjectId) {
  const existing = await User.findOne({ email: 'superadmin@gmail.com' });

  if (existing) {
    console.log('Super Admin user already exists.');
    return;
  }

  await User.create({
    fullname: 'Aku',
    email: 'superadmin@gmail.com',
    password: 'password',
    roles: [superAdminRoleId],
  });

  console.log('Super Admin user seeded.');
}
