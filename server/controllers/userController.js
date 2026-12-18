import { User } from '../models/User.js';
import { Fiction } from '../models/Fiction.js';
import { Chapter } from '../models/Chapter.js';

/**
 * GET /api/users/:username
 * Public profile — returns user info + aggregate stats
 */
export const getPublicProfile = async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.username }).select(
      '-password -email'
    );

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Count fictions authored by this user
    const fictionCount = await Fiction.countDocuments({
      $or: [{ author: user._id }, { authorId: user._id }],
    });

    const doc = user.toObject();

    res.json({
      user: {
        ...doc,
        stats: {
          fictions: fictionCount,
        },
      },
    });
  } catch (error) {
    console.error('getPublicProfile error:', error);
    res.status(500).json({ message: error.message });
  }
};

/**
 * GET /api/users/:username/fictions
 * Public list of fictions for a user profile
 */
export const getUserFictions = async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.username }).select('_id');
    if (!user) return res.status(404).json({ message: 'User not found' });

    const fictions = await Fiction.find({
      $or: [{ author: user._id }, { authorId: user._id }],
    }).sort({ updatedAt: -1 });

    res.json(fictions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * PUT /api/users/profile
 * Protected — update the authenticated user's profile
 */
export const updateProfile = async (req, res) => {
  try {
    const { avatar, banner, bio, location, website, gender, birthDate } = req.body;

    const allowedUpdates = {};
    if (avatar !== undefined) allowedUpdates.avatar = avatar;
    if (banner !== undefined) allowedUpdates.banner = banner;
    if (bio !== undefined) allowedUpdates.bio = bio.slice(0, 500);
    if (location !== undefined) allowedUpdates.location = location.slice(0, 100);
    if (website !== undefined) allowedUpdates.website = website;
    if (gender !== undefined) allowedUpdates.gender = gender;
    if (birthDate !== undefined) allowedUpdates.birthDate = birthDate || null;

    const updated = await User.findByIdAndUpdate(
      req.user._id,
      { $set: allowedUpdates },
      { new: true }
    ).select('-password');

    res.json(updated);
  } catch (error) {
    console.error('updateProfile error:', error);
    res.status(500).json({ message: error.message });
  }
};
