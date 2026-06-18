import mongoose from 'mongoose';

const SettingsSchema = new mongoose.Schema({
  contactEmail: { type: String, default: 'info@petfoodbuffen.com' },
  contactPhone: { type: String, default: '+1234567890' },
  address: { type: String, default: '123 Pet Food Street, Global City' }
}, { timestamps: true });

export default mongoose.models.Settings || mongoose.model('Settings', SettingsSchema);
