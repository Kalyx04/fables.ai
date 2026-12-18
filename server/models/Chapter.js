import mongoose from 'mongoose';

const chapterSchema = new mongoose.Schema(
  {
    fiction: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Fiction',
    },
    fictionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Fiction',
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    authorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    chapterNumber: {
      type: Number,
    },
    order: {
      type: Number,
    },
    title: {
      type: String,
      trim: true,
      default: 'Untitled Chapter',
    },
    content: {
      type: mongoose.Schema.Types.Mixed,
    },
    draftContent: {
      type: String,
      default: '',
    },
    publishedContent: {
      type: mongoose.Schema.Types.Mixed,
      default: '',
    },
    status: {
      type: String,
      enum: ['draft', 'published'],
      default: 'draft',
    },
    wordCount: {
      type: Number,
      default: 0,
    },
    views: {
      type: Number,
      default: 0,
    },
    publishedAt: {
      type: Date,
    },
  },
  { timestamps: true, strict: false, strictPopulate: false }
);

export const Chapter = mongoose.model('Chapter', chapterSchema);
