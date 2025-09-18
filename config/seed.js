// const mongoose = require('mongoose');
// const dotenv = require('dotenv');
// const Organization = require('../models/Organization');
// const Admin = require('../models/Admin');
// const Employee = require('../models/Employee');

// dotenv.config();

// const seedData = async () => {
//   try {
//     await mongoose.connect(process.env.MONGO_URI);
    
//     // Clear existing data
//     await Organization.deleteMany();
//     await Admin.deleteMany();
//     await Employee.deleteMany();
    
//     // Create sample organization
//     const organization = await Organization.create({
//       name: 'Tech Solutions Inc',
//       email: 'info@techsolutions.com',
//       phone: '+1234567890',
//       address: '123 Tech Street, Silicon Valley, CA',
//       industry: 'Technology',
//       website: 'https://techsolutions.com'
//     });
    
//     // Create sample admin
//     const admin = await Admin.create({
//       firstName: 'John',
//       lastName: 'Doe',
//       email: 'admin@techsolutions.com',
//       password: 'password123',
//       organization: organization._id,
//       role: 'admin'
//     });
    
//     // Create sample employees
//     const employees = [
//       {
//         employeeId: 'EMP001',
//         firstName: 'Alice',
//         lastName: 'Johnson',
//         email: 'alice@techsolutions.com',
//         phone: '+1234567891',
//         position: 'Software Developer',
//         department: 'Engineering',
//         salary: 75000,
//         employmentType: 'full-time',
//         organization: organization._id
//       },
//       {
//         employeeId: 'EMP002',
//         firstName: 'Bob',
//         lastName: 'Smith',
//         email: 'bob@techsolutions.com',
//         phone: '+1234567892',
//         position: 'Project Manager',
//         department: 'Management',
//         salary: 85000,
//         employmentType: 'full-time',
//         organization: organization._id
//       },
//       {
//         employeeId: 'EMP003',
//         firstName: 'Carol',
//         lastName: 'Brown',
//         email: 'carol@techsolutions.com',
//         phone: '+1234567893',
//         position: 'UX Designer',
//         department: 'Design',
//         salary: 70000,
//         employmentType: 'full-time',
//         organization: organization._id
//       }
//     ];
    
//     await Employee.insertMany(employees);
    
//     console.log('✅ Sample data seeded successfully');
//     console.log('Admin login: admin@techsolutions.com / password123');
    
//     process.exit(0);
//   } catch (error) {
//     console.error('❌ Error seeding data:', error);
//     process.exit(1);
//   }
// };

// seedData();
