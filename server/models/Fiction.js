import mongoose from 'mongoose';

const fictionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Fiction title is required'],
      trim: true,
      maxlength: 200,
    },
    synopsis: {
      type: String,
      default: '',
    },
    coverUrl: {
      type: String,
      default: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600',
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    authorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    genres: {
      type: [String],
      default: ['Fantasy'],
    },
    tags: {
      type: [String],
      default: [],
    },
    status: {
      type: String,
      default: 'Ongoing',
    },
    views: {
      type: Number,
      default: 0,
    },
    likes: {
      type: Number,
      default: 0,
    },
    rating: {
      type: Number,
      default: 4.8,
    },
    stats: {
      views: { type: Number, default: 0 },
      rating: { type: Number, default: 4.8 },
    },
  },
  { timestamps: true, strict: false, strictPopulate: false }
);

export const Fiction = mongoose.model('Fiction', fictionSchema);
