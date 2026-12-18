import { User } from './models/User.js';
import { Fiction } from './models/Fiction.js';
import { Chapter } from './models/Chapter.js';

export const seedInitialData = async () => {
  try {
    const userCount = await User.countDocuments();
    if (userCount > 0) return;

    console.log('[Seed] Seeding initial demo data for Fables.ai...');

    const demoUser = await User.create({
      username: 'AuraCraft',
      email: 'author@fables.ai',
      password: 'password123',
      role: 'writer',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      bio: 'Fantasy author crafting mythical worlds and high-stakes adventure fables.'
    });

    const fiction1 = await Fiction.create({
      title: 'Echoes of the Aetherium',
      synopsis: 'In a shattered realm where magic is harvested like starlight, a young archivist discovers an ancient codex capable of altering reality itself. As dark factions move to claim the power, she must choose between preserving history or rewriting it.',
      coverUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600',
      author: demoUser._id,
      genres: ['Fantasy', 'Adventure'],
      tags: ['Magic System', 'Female Lead', 'Artifacts'],
      status: 'Ongoing',
      views: 1420,
      likes: 389,
      rating: 4.9
    });

    const fiction2 = await Fiction.create({
      title: 'Neon Whispers: Cyber Genesis',
      synopsis: 'Underneath the flickering neon of Sector 7, a rogue hacker uncovers a black-market memory trade that threatens to wipe human consciousness across the metropolis.',
      coverUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=600',
      author: demoUser._id,
      genres: ['Sci-Fi', 'Cyberpunk'],
      tags: ['Dystopian', 'AI', 'Mystery'],
      status: 'Ongoing',
      views: 980,
      likes: 215,
      rating: 4.7
    });

    await Chapter.create({
      fiction: fiction1._id,
      chapterNumber: 1,
      title: 'Chapter 1: The Broken Spire',
      draftContent: '<p>The wind blew cold across the ruined stone of the High Sanctuary. Lyra tightened her cloak, her fingers tracing the etched runes on the leather-bound tome at her side.</p><p>"It shouldn’t exist," whispered Kael, peering into the chasm below. "The Aetherium fell five centuries ago."</p><p>Lyra didn’t answer. She opened the latch. Instantly, a soft violet luminescence shimmered from the pages, casting tall shadows against the decaying pillars.</p>',
      publishedContent: '<p>The wind blew cold across the ruined stone of the High Sanctuary. Lyra tightened her cloak, her fingers tracing the etched runes on the leather-bound tome at her side.</p><p>"It shouldn’t exist," whispered Kael, peering into the chasm below. "The Aetherium fell five centuries ago."</p><p>Lyra didn’t answer. She opened the latch. Instantly, a soft violet luminescence shimmered from the pages, casting tall shadows against the decaying pillars.</p>',
      status: 'published',
      wordCount: 78,
      views: 450,
      publishedAt: new Date()
    });

    await Chapter.create({
      fiction: fiction1._id,
      chapterNumber: 2,
      title: 'Chapter 2: Unbroken Echoes',
      draftContent: '<p>Inside the codex lay maps not of lands, but of time itself. Every passage recorded events that had yet to come...</p><p>Lyra turned the silver page, feeling a pulse echo through her veins.</p>',
      publishedContent: '<p>Inside the codex lay maps not of lands, but of time itself. Every passage recorded events that had yet to come...</p><p>Lyra turned the silver page, feeling a pulse echo through her veins.</p>',
      status: 'published',
      wordCount: 42,
      views: 310,
      publishedAt: new Date()
    });

    console.log('[Seed] Demo data successfully seeded!');
  } catch (error) {
    console.error('[Seed Error]', error.message);
  }
};
