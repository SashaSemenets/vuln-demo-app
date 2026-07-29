const mongoose = require('mongoose');

const MONGO_URL = process.env.MONGO_URL || 'mongodb://localhost:27017/vulndemo';

const User = mongoose.model('User', new mongoose.Schema({
  email: String,
  password: String,
  role: { type: String, default: 'user' },
  ssn: String,
}));

async function main() {
  await mongoose.connect(MONGO_URL);
  await User.deleteMany({});
  await User.insertMany([
    { email: 'admin@example.com', password: 'S3cur3P@ss', role: 'admin', ssn: '123-45-6789' },
    { email: 'alice@example.com', password: 'alicepwd', role: 'user', ssn: '111-22-3333' },
    { email: 'bob@example.com', password: 'bobpwd', role: 'user', ssn: '444-55-6666' },
  ]);
  console.log('Seeded 3 users.');
  await mongoose.disconnect();
}

main().catch((e) => { console.error(e); process.exit(1); });
