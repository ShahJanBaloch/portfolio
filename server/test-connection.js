const mongoose = require('mongoose');

const MONGODB_URI = 'mongodb+srv://shah:as44@cluster0.rw5hc6y.mongodb.net/portfolio?retryWrites=true&w=majority';

console.log('Attempting to connect to MongoDB Atlas...');
console.log('Connection URI:', MONGODB_URI.replace(/:.*@/, ':***@'));

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('✅ SUCCESS! Connected to MongoDB Atlas!');
    console.log('Database name:', mongoose.connection.name);
    console.log('Host:', mongoose.connection.host);
    process.exit(0);
  })
  .catch((err) => {
    console.log('❌ FAILED to connect!');
    console.log('Error:', err.message);
    console.log('\nPossible solutions:');
    console.log('1. Wait 5 more minutes for IP whitelist to propagate');
    console.log('2. Double-check username/password in Atlas Database Access');
    console.log('3. Make sure cluster is not in "Paused" state');
    process.exit(1);
  });