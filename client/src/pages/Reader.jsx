import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { useTheme } from '../context/ThemeContext';
import { ChevronLeft, ChevronRight, Settings, List } from 'lucide-react';

const tiptapToHtml = (input) => {
  if (!input) return '<p>No content in this chapter.</p>';
  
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

export const Reader = () => {
  const { id } = useParams();

  const { readerTheme, setReaderTheme, fontSize, setFontSize, fontFamily, setFontFamily } = useTheme();

  const [chapter, setChapter] = useState(null);
  const [allChapters, setAllChapters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [showToc, setShowToc] = useState(false);

  useEffect(() => {
    fetchChapterData();
    window.scrollTo(0, 0);
  }, [id]);

  const fetchChapterData = async () => {
    setLoading(true);
    try {
      const ch = await api.getChapterById(id);
      setChapter(ch);

      if (ch.fiction?._id || ch.fiction) {
        const fictionId = typeof ch.fiction === 'object' ? ch.fiction._id : ch.fiction;
        const chaptersList = await api.getChapters(fictionId);
        setAllChapters(chaptersList.filter((c) => c.status === 'published' || c._id === ch._id));
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '5rem 0', color: 'var(--text-muted)' }}>Opening Kindle mode...</div>;
  }

  if (!chapter) {
    return <div style={{ textAlign: 'center', padding: '5rem 0' }}>Chapter not found.</div>;
  }

  const currentIndex = allChapters.findIndex((c) => c._id === chapter._id);
  const prevChapter = currentIndex > 0 ? allChapters[currentIndex - 1] : null;
  const nextChapter = currentIndex < allChapters.length - 1 ? allChapters[currentIndex + 1] : null;

  const fontMap = {
    serif: "'Playfair Display', Georgia, serif",
    sans: "'Inter', sans-serif",
    mono: "'Source Code Pro', monospace",
  };

  const htmlContent = tiptapToHtml(chapter.publishedContent || chapter.draftContent || chapter.content);

  return (
    <div className={`theme-${readerTheme}`} style={{ minHeight: '100vh', background: 'var(--bg-reader)', color: 'var(--text-reader)', transition: 'all 0.2s ease' }}>
      
      {/* Top Floating Control Header */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          background: 'var(--bg-reader)',
          borderBottom: '1px solid var(--border-reader)',
          padding: '0.65rem 1.5rem',
          display: 'flex',
          justify: 'space-between',
          alignItems: 'center',
          opacity: 0.9,
        }}
      >
        <Link
          to={`/fiction/${chapter.fiction?._id || chapter.fiction}`}
          style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'inherit', textDecoration: 'none', fontWeight: 500, fontSize: '0.85rem' }}
        >
          <ChevronLeft size={16} /> {chapter.fiction?.title || 'Back'}
        </Link>

        {/* Action Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <button onClick={() => setShowToc(!showToc)} className="btn btn-ghost btn-sm" style={{ color: 'inherit' }}>
            <List size={16} /> TOC
          </button>
          <button onClick={() => setShowSettings(!showSettings)} className="btn btn-ghost btn-sm" style={{ color: 'inherit' }}>
            <Settings size={16} />
          </button>
        </div>
      </div>

      {/* Settings Modal Bar */}
      {showSettings && (
        <div
          style={{
            maxWidth: '640px',
            margin: '1rem auto',
            padding: '1rem 1.25rem',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-reader)',
            background: 'var(--bg-reader)',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.85rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.8rem', width: '70px', fontWeight: 600 }}>Theme:</span>
            {['dark', 'midnight', 'sepia', 'light'].map((t) => (
              <button
                key={t}
                onClick={() => setReaderTheme(t)}
                className={`btn btn-sm ${readerTheme === t ? 'btn-primary' : 'btn-secondary'}`}
                style={{ textTransform: 'capitalize', fontSize: '0.75rem' }}
              >
                {t}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.8rem', width: '70px', fontWeight: 600 }}>Font:</span>
            {['serif', 'sans', 'mono'].map((f) => (
              <button
                key={f}
                onClick={() => setFontFamily(f)}
                className={`btn btn-sm ${fontFamily === f ? 'btn-primary' : 'btn-secondary'}`}
                style={{ textTransform: 'capitalize', fontSize: '0.75rem' }}
              >
                {f}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.8rem', width: '70px', fontWeight: 600 }}>Size ({fontSize}px):</span>
            <button onClick={() => setFontSize(Math.max(14, fontSize - 2))} className="btn btn-secondary btn-sm">
              A-
            </button>
            <button onClick={() => setFontSize(Math.min(28, fontSize + 2))} className="btn btn-secondary btn-sm">
              A+
            </button>
          </div>
        </div>
      )}

      {/* Table of Contents Drawer */}
      {showToc && (
        <div
          style={{
            maxWidth: '640px',
            margin: '1rem auto',
            padding: '1.25rem',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-reader)',
            background: 'var(--bg-reader)',
          }}
        >
          <h4 style={{ fontWeight: 700, marginBottom: '0.75rem', fontSize: '0.95rem' }}>Table of Contents</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', maxHeight: '220px', overflowY: 'auto' }}>
            {allChapters.map((c) => (
              <Link
                key={c._id}
                to={`/read/${c._id}`}
                onClick={() => setShowToc(false)}
                style={{
                  padding: '0.4rem 0.65rem',
                  borderRadius: 'var(--radius-sm)',
                  background: c._id === chapter._id ? 'rgba(120,120,120,0.15)' : 'transparent',
                  color: 'inherit',
                  textDecoration: 'none',
                  fontSize: '0.875rem',
                  fontWeight: c._id === chapter._id ? 700 : 400,
                }}
              >
                Chapter {c.chapterNumber}: {c.title}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Main Kindle Reader Column */}
      <main
        style={{
          maxWidth: '680px',
          margin: '0 auto',
          padding: '4rem 1.5rem 6rem 1.5rem',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div style={{ fontSize: '0.8rem', opacity: 0.6, textTransform: 'uppercase', letterSpacing: '1.5px', fontWeight: 600 }}>
            Chapter {chapter.chapterNumber}
          </div>
          <h1 style={{ fontSize: '2.4rem', fontWeight: 700, marginTop: '0.5rem', fontFamily: fontMap[fontFamily], lineHeight: 1.25 }}>
            {chapter.title}
          </h1>
        </div>

        {/* Content Body */}
        <div
          style={{
            fontFamily: fontMap[fontFamily],
            fontSize: `${fontSize}px`,
            lineHeight: 1.85,
            textAlign: 'justify',
          }}
          dangerouslySetInnerHTML={{
            __html: htmlContent,
          }}
        />

        {/* Bottom Next/Prev Chapter Navigation */}
        <div
          style={{
            display: 'flex',
            justify: 'space-between',
            alignItems: 'center',
            marginTop: '5rem',
            paddingTop: '2rem',
            borderTop: '1px solid var(--border-reader)',
          }}
        >
          {prevChapter ? (
            <Link to={`/read/${prevChapter._id}`} className="btn btn-secondary" style={{ color: 'inherit' }}>
              <ChevronLeft size={16} /> Previous Chapter
            </Link>
          ) : (
            <div />
          )}

          {nextChapter ? (
            <Link to={`/read/${nextChapter._id}`} className="btn btn-primary">
              Next Chapter <ChevronRight size={16} />
            </Link>
          ) : (
            <Link to={`/fiction/${chapter.fiction?._id || chapter.fiction}`} className="btn btn-secondary" style={{ color: 'inherit' }}>
              End of Available Chapters
            </Link>
          )}
        </div>
      </main>

    </div>
  );
};
