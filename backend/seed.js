require('dotenv').config();
const mongoose = require('mongoose');
const Doctor = require('./models/Doctor');

const SEED_DOCTORS = [
  {
    name: 'Dr. Aarav Mehta',
    specialization: 'Cardiology',
    consultationFee: 500,
    isAvailable: true,
  },
  {
    name: 'Dr. Priya Sharma',
    specialization: 'Dermatology',
    consultationFee: 600,
    isAvailable: true,
  },
  {
    name: 'Dr. Vikram Desai',
    specialization: 'Orthopedics',
    consultationFee: 800,
    isAvailable: false,
  },
];

async function seedDoctors() {
  if (!process.env.MONGO_URI) {
    throw new Error('Missing MONGO_URI in environment variables.');
  }

  await mongoose.connect(process.env.MONGO_URI);

  for (const doc of SEED_DOCTORS) {
    await Doctor.findOneAndUpdate(
      { name: doc.name, specialization: doc.specialization },
      { $setOnInsert: doc },
      { upsert: true, new: true, runValidators: true }
    );
  }

  const allDoctors = await Doctor.find().sort({ name: 1 });
  console.log(`Seeded doctors (${allDoctors.length} total):`);
  for (const d of allDoctors) {
    console.log(
      `- ${d._id} | ${d.name} (${d.specialization}) | fee=${d.consultationFee} | isAvailable=${d.isAvailable}`
    );
  }

  await mongoose.disconnect();
}

seedDoctors().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
