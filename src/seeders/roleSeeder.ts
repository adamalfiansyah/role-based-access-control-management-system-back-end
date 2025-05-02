import { Role } from '../models/Role';

export async function seedRole(): Promise<
  Required<{ _id: import('mongoose').Types.ObjectId }>
> {
  const existing = await Role.findOne({ name: 'Super Admin' });

  if (existing) {
    console.log('Super Admin role already exists.');
    return existing;
  }

  const role = await Role.create({
    name: 'Super Admin',
    permissions: ['all'],
  });

  console.log('Super Admin role seeded.');
  return role;
}
