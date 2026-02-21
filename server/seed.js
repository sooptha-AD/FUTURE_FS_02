const { sequelize } = require('./config/db');
const User = require('./models/User');
const Lead = require('./models/Lead');

const seedData = async () => {
  try {
    await sequelize.sync({ force: true });
    console.log('Database synchronized');

    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@crm.com',
      password: 'admin123'
    });
    console.log('Admin user created:', admin.email);

    const leads = await Lead.bulkCreate([
      {
        name: 'John Smith',
        email: 'john.smith@email.com',
        phone: '555-1234',
        source: 'website',
        status: 'new',
        notes: [{ text: 'Interested in our product', createdAt: new Date() }]
      },
      {
        name: 'Sarah Johnson',
        email: 'sarah.j@company.com',
        phone: '555-5678',
        source: 'facebook',
        status: 'contacted',
        notes: [{ text: 'Follow up next week', createdAt: new Date() }]
      },
      {
        name: 'Mike Brown',
        email: 'mike.brown@business.com',
        phone: '555-9012',
        source: 'referral',
        status: 'converted',
        notes: [{ text: 'Signed contract!', createdAt: new Date() }]
      },
      {
        name: 'Emily Davis',
        email: 'emily.d@startup.io',
        phone: '555-3456',
        source: 'website',
        status: 'new',
        notes: []
      },
      {
        name: 'David Wilson',
        email: 'd.wilson@corp.com',
        phone: '555-7890',
        source: 'other',
        status: 'contacted',
        notes: [{ text: 'Demo scheduled', createdAt: new Date() }]
      },
      {
        name: 'Lisa Anderson',
        email: 'lisa.a@email.com',
        phone: '555-2468',
        source: 'facebook',
        status: 'new',
        notes: []
      },
      {
        name: 'James Taylor',
        email: 'james.t@company.com',
        phone: '555-1357',
        source: 'referral',
        status: 'converted',
        notes: [{ text: 'Annual contract', createdAt: new Date() }]
      },
      {
        name: 'Jennifer Martin',
        email: 'jen.m@business.com',
        phone: '555-9753',
        source: 'website',
        status: 'contacted',
        notes: [{ text: 'Pricing discussion', createdAt: new Date() }]
      }
    ]);
    console.log(`Created ${leads.length} sample leads`);

    console.log('\n--- Seed Data Complete ---');
    console.log('Admin Login:');
    console.log('  Email: admin@crm.com');
    console.log('  Password: admin123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
