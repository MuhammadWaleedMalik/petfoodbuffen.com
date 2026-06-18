import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  fullName: { type: String, required: true },
  description: { type: String },
  experience: { type: String },
  age: { type: Number },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  packages: [{
    planName: { type: String },
    status: { type: String, enum: ['active', 'suspended'], default: 'active' },
    purchasedAt: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

export default mongoose.models.User || mongoose.model('User', UserSchema);
