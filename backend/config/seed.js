const User = require('../models/User');

const seedAdmin = async () => {
  try {
    const adminExists = await User.findOne({ role: 'admin' });
    if (adminExists) {
      console.log(`Admin user already exists: ${adminExists.email}`);
      return;
    }

    await User.create({
      name: 'Admin',
      email: 'admin@admin.com',
      password: 'admin123',
      role: 'admin'
    });

    console.log(`\n========================================`);
    console.log(`  Default Admin User Created!`);
    console.log(`  Email:    admin@admin.com`);
    console.log(`  Password: admin123`);
    console.log(`========================================\n`);
  } catch (error) {
    console.error('Error seeding admin user:', error.message);
  }
};

module.exports = seedAdmin;
