import './config/env.js';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import { seedCatalogue } from './services/seedCatalogue.js';
try { await connectDB(); await seedCatalogue(); console.log('Catalogue seeded. Existing entries were not overwritten.'); }
catch (error) { console.error('Seeding failed:', error.message); process.exitCode = 1; }
finally { await mongoose.disconnect(); }
