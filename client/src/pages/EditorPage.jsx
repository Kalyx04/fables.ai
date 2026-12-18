import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api } from '../services/api';
import { TiptapEditor } from '../components/TiptapEditor';
import { ChevronLeft, Save, Globe, Trash2, Check, Clock } from 'lucide-react';

const tiptapToHtml = (input) => {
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

export const EditorPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [chapter, setChapter] = useState(null);
  const [title, setTitle] = useState('');
  const [draftContent, setDraftContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState('Saved');

  useEffect(() => {
    fetchChapter();
  }, [id]);

  const fetchChapter = async () => {
    setLoading(true);
    try {
      const data = await api.getChapterById(id);
      setChapter(data);
      setTitle(data.title || 'Untitled Chapter');

      const rawContent = data.draftContent || data.publishedContent || data.content || '';
      const htmlContent = tiptapToHtml(rawContent);
      setDraftContent(htmlContent);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveDraft = async () => {
    setSaving(true);
    setSaveStatus('Saving...');
    try {
      const updated = await api.saveDraft(id, { title, draftContent });
      setChapter(updated);
      setSaveStatus('Saved');
    } catch (error) {
      setSaveStatus('Error saving');
      alert(error.message);
    } finally {
      setSaving(false);
    }
  };

  const handlePublish = async () => {
    if (window.confirm('Ready to publish this chapter to readers?')) {
      try {
        await handleSaveDraft();
        const published = await api.publishChapter(id);
        setChapter(published);
        alert('Chapter published!');
      } catch (error) {
        alert(error.message);
      }
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Delete this chapter?')) {
      try {
        await api.deleteChapter(id);
        const fictionId = typeof chapter.fiction === 'object' ? chapter.fiction?._id : chapter.fiction;
        navigate(`/fiction/${fictionId}`);
      } catch (error) {
        alert(error.message);
      }
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '5rem 0', color: 'var(--text-muted)' }}>Opening Notion editor...</div>;
  }

  if (!chapter) {
    return <div style={{ textAlign: 'center', padding: '5rem 0' }}>Chapter not found.</div>;
  }

  const plainText = typeof draftContent === 'string' ? draftContent.replace(/<[^>]*>/g, '').trim() : '';
  const wordCount = plainText ? plainText.split(/\s+/).filter(Boolean).length : 0;

  const fictionId = typeof chapter.fiction === 'object' ? chapter.fiction?._id : chapter.fiction;

  return (
    <div style={{ maxWidth: '850px', margin: '0 auto', padding: '2rem 1.5rem 5rem 1.5rem' }}>
      
      {/* Editor Header Navigation Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
        <Link
          to={`/fiction/${fictionId}`}
          className="btn btn-ghost btn-sm"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
        >
          <ChevronLeft size={16} /> Back to Story
        </Link>

        {/* Word Count & Status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', fontSize: '0.8rem', color: 'var(--text-dim)' }}>
          <span>{wordCount} words</span>
          <span style={{ width: '1px', height: '12px', background: 'var(--border-color)' }} />
          <span style={{ display: 'flex', alignItems: 'center', gap: '3px', color: saveStatus === 'Saved' ? '#10b981' : 'var(--text-muted)' }}>
            {saveStatus === 'Saved' ? <Check size={13} /> : <Clock size={13} />} {saveStatus}
          </span>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <button onClick={handleSaveDraft} disabled={saving} className="btn btn-secondary btn-sm">
            <Save size={14} /> Save Draft
          </button>

          <button onClick={handlePublish} className="btn btn-primary btn-sm">
            <Globe size={14} /> {chapter.status === 'published' ? 'Update Published' : 'Publish'}
          </button>

          <button onClick={handleDelete} className="btn btn-ghost btn-sm" style={{ color: '#ef4444' }}>
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Notion Title Header Input */}
      <div style={{ marginBottom: '1.5rem' }}>
        <input
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            setSaveStatus('Unsaved changes');
          }}
          placeholder="Untitled Chapter"
          style={{
            width: '100%',
            background: 'transparent',
            border: 'none',
            padding: '0.25rem 0',
            fontSize: '2.4rem',
            fontWeight: 800,
            color: '#ffffff',
            outline: 'none',
            fontFamily: 'var(--font-ui)',
            letterSpacing: '-0.02em',
          }}
        />
      </div>

      {/* Notion Editor Canvas */}
      <TiptapEditor
        content={draftContent}
        onChange={(html) => {
          setDraftContent(html);
          setSaveStatus('Unsaved changes');
        }}
      />

    </div>
  );
};
