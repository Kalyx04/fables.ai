import React, { useEffect } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Heading from '@tiptap/extension-heading';
import Underline from '@tiptap/extension-underline';
import Placeholder from '@tiptap/extension-placeholder';
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Heading1,
  Heading2,
  List,
  ListOrdered,
  Quote,
  Undo,
  Redo,
} from 'lucide-react';

export const TiptapEditor = ({ content, onChange, placeholder = 'Type your story chapter...' }) => {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Heading.configure({ levels: [1, 2, 3] }),
      Underline,
      Placeholder.configure({ placeholder }),
    ],
    content: content || '',
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content || '');
    }
  }, [content, editor]);

  if (!editor) return null;

  return (
    <div
      style={{
        background: 'var(--bg-main)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
      }}
    >
      {/* Notion-style Sleek Toolbar */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '0.25rem',
          padding: '0.4rem 0.75rem',
          background: 'var(--bg-surface)',
          borderBottom: '1px solid var(--border-color)',
        }}
      >
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className="btn btn-ghost btn-sm"
          style={{ color: editor.isActive('bold') ? '#ffffff' : 'var(--text-muted)', background: editor.isActive('bold') ? 'var(--bg-card-hover)' : 'transparent' }}
          title="Bold"
        >
          <Bold size={15} />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className="btn btn-ghost btn-sm"
          style={{ color: editor.isActive('italic') ? '#ffffff' : 'var(--text-muted)', background: editor.isActive('italic') ? 'var(--bg-card-hover)' : 'transparent' }}
          title="Italic"
        >
          <Italic size={15} />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          className="btn btn-ghost btn-sm"
          style={{ color: editor.isActive('underline') ? '#ffffff' : 'var(--text-muted)', background: editor.isActive('underline') ? 'var(--bg-card-hover)' : 'transparent' }}
          title="Underline"
        >
          <UnderlineIcon size={15} />
        </button>

        <div style={{ width: '1px', height: '16px', background: 'var(--border-color)', margin: '0 4px' }} />

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          className="btn btn-ghost btn-sm"
          style={{ color: editor.isActive('heading', { level: 1 }) ? '#ffffff' : 'var(--text-muted)', background: editor.isActive('heading', { level: 1 }) ? 'var(--bg-card-hover)' : 'transparent' }}
          title="Heading 1"
        >
          <Heading1 size={15} />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className="btn btn-ghost btn-sm"
          style={{ color: editor.isActive('heading', { level: 2 }) ? '#ffffff' : 'var(--text-muted)', background: editor.isActive('heading', { level: 2 }) ? 'var(--bg-card-hover)' : 'transparent' }}
          title="Heading 2"
        >
          <Heading2 size={15} />
        </button>

        <div style={{ width: '1px', height: '16px', background: 'var(--border-color)', margin: '0 4px' }} />

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className="btn btn-ghost btn-sm"
          style={{ color: editor.isActive('bulletList') ? '#ffffff' : 'var(--text-muted)', background: editor.isActive('bulletList') ? 'var(--bg-card-hover)' : 'transparent' }}
          title="Bullet List"
        >
          <List size={15} />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className="btn btn-ghost btn-sm"
          style={{ color: editor.isActive('orderedList') ? '#ffffff' : 'var(--text-muted)', background: editor.isActive('orderedList') ? 'var(--bg-card-hover)' : 'transparent' }}
          title="Numbered List"
        >
          <ListOrdered size={15} />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          className="btn btn-ghost btn-sm"
          style={{ color: editor.isActive('blockquote') ? '#ffffff' : 'var(--text-muted)', background: editor.isActive('blockquote') ? 'var(--bg-card-hover)' : 'transparent' }}
          title="Blockquote"
        >
          <Quote size={15} />
        </button>

        <div style={{ width: '1px', height: '16px', background: 'var(--border-color)', margin: '0 4px' }} />

        <button
          type="button"
          onClick={() => editor.chain().focus().undo().run()}
          className="btn btn-ghost btn-sm"
          title="Undo"
        >
          <Undo size={15} />
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().redo().run()}
          className="btn btn-ghost btn-sm"
          title="Redo"
        >
          <Redo size={15} />
        </button>
      </div>

      {/* Notion Editor Content Box */}
      <div style={{ padding: '1.5rem 2rem', minHeight: '450px' }}>
        <EditorContent editor={editor} />
      </div>
    </div>
  );
};
