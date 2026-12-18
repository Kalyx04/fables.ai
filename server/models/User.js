import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, 'Username is required'],
      unique: true,
      trim: true,
      minlength: 3,
      maxlength: 30,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: 6,
    },
    avatar: {
      type: String,
      default: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    },
    bio: {
      type: String,
      default: '',
      maxlength: 500,
    },
    banner: {
      type: String,
      default: '',
    },
    location: {
      type: String,
      default: '',
      maxlength: 100,
    },
    website: {
      type: String,
      default: '',
    },
    gender: {
      type: String,
      default: '',
    },
    birthDate: {
      type: Date,
    },
    role: {
      type: String,
      enum: ['reader', 'writer', 'admin'],
      default: 'writer',
    },
  },
  { timestamps: true }
);

// Hash password prior to saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Method to verify password
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

export const User = mongoose.model('User', userSchema);
