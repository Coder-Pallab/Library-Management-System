const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const dns = require('dns');

dns.setServers(["1.1.1.1", "8.8.8.8"]);
dotenv.config();

const upgradeToAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to DB...');
    
    // Find the first user or a specific user
    const user = await User.findOne();
    if (!user) {
      console.log('No user found! Please register a user first.');
      process.exit();
    }
    
    user.role = 'Admin';
    await user.save();
    
    console.log(`Success! ${user.email} is now an Admin!`);
    console.log('IMPORTANT: Please logout and login again in the UI to see the Admin features (including adding books).');
    process.exit();
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

upgradeToAdmin();
