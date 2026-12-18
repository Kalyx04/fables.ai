import { Fiction } from '../models/Fiction.js';
import { Chapter } from '../models/Chapter.js';
import { normalizeChapter } from './chapterController.js';

export const getFictions = async (req, res) => {
  try {
    const { search, genre, sort } = req.query;
    let query = {};

    if (search) {
      query.title = { $regex: search, $options: 'i' };
    }

    if (genre && genre !== 'All') {
      query.genres = genre;
    }

    let sortOptions = { createdAt: -1 };
    if (sort === 'popular') sortOptions = { views: -1, 'stats.views': -1 };
    if (sort === 'rating') sortOptions = { rating: -1, 'stats.rating': -1 };

    const fictions = await Fiction.find(query)
      .populate('author', 'username avatar')
      .populate('authorId', 'username avatar')
      .sort(sortOptions);

    const normalized = fictions.map((f) => {
      const doc = f.toObject ? f.toObject() : f;
      return {
        ...doc,
        author: doc.author || doc.authorId || { username: 'Author' },
        views: doc.views || doc.stats?.views || 0,
        rating: doc.rating || doc.stats?.rating || 4.9,
      };
    });

    res.json(normalized);
  } catch (error) {
    console.error('getFictions error:', error);
    res.status(500).json({ message: error.message });
  }
};

export const getFictionById = async (req, res) => {
  try {
    const rawFiction = await Fiction.findById(req.params.id)
      .populate('author', 'username avatar bio')
      .populate('authorId', 'username avatar bio');
    rawFiction.views = (rawFiction.views || 0) + 1;
    await rawFiction.save();

    if (!rawFiction) {
      return res.status(404).json({ message: 'Fiction not found' });
    }

    const doc = rawFiction.toObject ? rawFiction.toObject() : rawFiction;
    const fiction = {
      ...doc,
      author: doc.author || doc.authorId || { username: 'Author' },
      views: doc.views || doc.stats?.views || 0,
      rating: doc.rating || doc.stats?.rating || 4.9,
    };

    const rawChapters = await Chapter.find({
      $or: [{ fiction: fiction._id }, { fictionId: fiction._id }],
    }).sort({ chapterNumber: 1, order: 1 });

    const chapters = rawChapters.map(normalizeChapter);

    res.json({ fiction, chapters });
  } catch (error) {
    console.error('getFictionById error:', error);
    res.status(500).json({ message: error.message });
  }
};

export const getMyFictions = async (req, res) => {
  try {
    const fictions = await Fiction.find({
      $or: [{ author: req.user._id }, { authorId: req.user._id }],
    }).sort({ updatedAt: -1 });

    res.json(fictions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createFiction = async (req, res) => {
  try {
    const { title, synopsis, genres, tags, coverUrl } = req.body;

    const fiction = await Fiction.create({
      title,
      synopsis,
      genres: genres || ['Fantasy'],
      tags: tags || [],
      coverUrl: coverUrl || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600',
      author: req.user._id,
      authorId: req.user._id,
    });

    res.status(201).json(fiction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateFiction = async (req, res) => {
  try {
    const fiction = await Fiction.findById(req.params.id);

    if (!fiction) {
      return res.status(404).json({ message: 'Fiction not found' });
    }

    const updated = await Fiction.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteFiction = async (req, res) => {
  try {
    const fiction = await Fiction.findById(req.params.id);

    if (!fiction) {
      return res.status(404).json({ message: 'Fiction not found' });
    }

    await Chapter.deleteMany({
      $or: [{ fiction: fiction._id }, { fictionId: fiction._id }],
    });
    await fiction.deleteOne();

    res.json({ message: 'Fiction and associated chapters removed successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
