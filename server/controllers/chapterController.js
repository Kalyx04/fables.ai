import { Chapter } from '../models/Chapter.js';
import { Fiction } from '../models/Fiction.js';

// Convert Tiptap JSON (object or JSON string) to clean HTML string
export const tiptapToHtml = (input) => {
  if (!input) return '';
  
  let jsonDoc = input;
  if (typeof input === 'string') {
    const trimmed = input.trim();
    if (trimmed.startsWith('{') && trimmed.endsWith('}')) {
      try {
        jsonDoc = JSON.parse(trimmed);
      } catch (e) {
        return input;
      }
    } else {
      return input;
    }
  }

  if (typeof jsonDoc !== 'object' || jsonDoc === null) {
    return String(input);
  }

  const parseNode = (node) => {
    if (!node) return '';

    if (node.type === 'text') {
      let text = node.text || '';
      if (node.marks && Array.isArray(node.marks)) {
        node.marks.forEach((mark) => {
          if (mark.type === 'bold') text = `<strong>${text}</strong>`;
          if (mark.type === 'italic') text = `<em>${text}</em>`;
          if (mark.type === 'underline') text = `<u>${text}</u>`;
          if (mark.type === 'link' && mark.attrs?.href) {
            text = `<a href="${mark.attrs.href}">${text}</a>`;
          }
        });
      }
      return text;
    }

    const childrenHtml = Array.isArray(node.content)
      ? node.content.map(parseNode).join('')
      : '';

    switch (node.type) {
      case 'doc':
        return childrenHtml;
      case 'paragraph':
        return `<p>${childrenHtml || '<br>'}</p>`;
      case 'heading': {
        const level = node.attrs?.level || 2;
        return `<h${level}>${childrenHtml}</h${level}>`;
      }
      case 'blockquote':
        return `<blockquote>${childrenHtml}</blockquote>`;
      case 'bulletList':
        return `<ul>${childrenHtml}</ul>`;
      case 'orderedList':
        return `<ol>${childrenHtml}</ol>`;
      case 'listItem':
        return `<li>${childrenHtml}</li>`;
      case 'hardBreak':
        return '<br>';
      default:
        return childrenHtml;
    }
  };

  return parseNode(jsonDoc);
};

// Helper to normalize chapter documents for legacy & new formats
export const normalizeChapter = (doc) => {
  if (!doc) return null;
  const ch = doc.toObject ? doc.toObject() : { ...doc };
  
  const fictionRef = ch.fiction || ch.fictionId;
  const chapterNumber = ch.chapterNumber || ch.order || 1;
  
  // Convert content / draftContent / publishedContent to HTML
  let draftHtml = tiptapToHtml(ch.draftContent || ch.content);
  let publishedHtml = tiptapToHtml(ch.publishedContent || (ch.status === 'published' ? (ch.draftContent || ch.content) : ''));

  return {
    ...ch,
    fiction: fictionRef,
    chapterNumber,
    draftContent: draftHtml || '',
    publishedContent: publishedHtml || '',
    status: ch.status || 'draft',
    wordCount: ch.wordCount || 0,
  };
};

export const getChaptersByFiction = async (req, res) => {
  try {
    const { fictionId } = req.params;
    const chapters = await Chapter.find({
      $or: [{ fiction: fictionId }, { fictionId: fictionId }],
    }).sort({ chapterNumber: 1, order: 1 });

    const normalized = chapters.map(normalizeChapter);
    res.json(normalized);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getChapterById = async (req, res) => {
  try {
    const rawChapter = await Chapter.findById(req.params.id).populate({
      path: 'fiction',
      select: 'title author',
      populate: { path: 'author', select: 'username' }
    });

    if (!rawChapter) {
      return res.status(404).json({ message: 'Chapter not found' });
    }

    if (rawChapter.status === 'published') {
      rawChapter.views = (rawChapter.views || 0) + 1;
      await rawChapter.save();
    }

    const normalized = normalizeChapter(rawChapter);
    res.json(normalized);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createChapter = async (req, res) => {
  try {
    const { fictionId, title, content } = req.body;

    const fiction = await Fiction.findById(fictionId);
    if (!fiction) {
      return res.status(404).json({ message: 'Fiction not found' });
    }

    const count = await Chapter.countDocuments({
      $or: [{ fiction: fictionId }, { fictionId: fictionId }],
    });

    const wordCount = content ? content.replace(/<[^>]*>/g, '').trim().split(/\s+/).filter(Boolean).length : 0;

    const chapter = await Chapter.create({
      fiction: fictionId,
      fictionId: fictionId,
      chapterNumber: count + 1,
      order: count + 1,
      title: title || `Chapter ${count + 1}`,
      draftContent: content || '<p>Start writing your chapter here...</p>',
      publishedContent: '',
      status: 'draft',
      wordCount,
    });

    res.status(201).json(normalizeChapter(chapter));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateDraft = async (req, res) => {
  try {
    const { title, draftContent } = req.body;
    const chapter = await Chapter.findById(req.params.id).populate('fiction');

    if (!chapter) {
      return res.status(404).json({ message: 'Chapter not found' });
    }

    if (title) chapter.title = title;
    if (draftContent !== undefined) {
      chapter.draftContent = draftContent;
      const plainText = typeof draftContent === 'string' ? draftContent.replace(/<[^>]*>/g, '').trim() : '';
      chapter.wordCount = plainText ? plainText.split(/\s+/).filter(Boolean).length : 0;
    }

    await chapter.save();
    res.json(normalizeChapter(chapter));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const publishChapter = async (req, res) => {
  try {
    const chapter = await Chapter.findById(req.params.id);

    if (!chapter) {
      return res.status(404).json({ message: 'Chapter not found' });
    }

    chapter.publishedContent = chapter.draftContent || chapter.content || '';
    chapter.status = 'published';
    chapter.publishedAt = new Date();

    await chapter.save();
    res.json(normalizeChapter(chapter));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteChapter = async (req, res) => {
  try {
    const chapter = await Chapter.findById(req.params.id);

    if (!chapter) {
      return res.status(404).json({ message: 'Chapter not found' });
    }

    await chapter.deleteOne();
    res.json({ message: 'Chapter deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
