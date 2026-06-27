import React, { useState, useEffect } from 'react';
import { Plus, Search, Calendar, Folder, Save, Trash2, Edit3 } from 'lucide-react';

const NoteSection = ({ notes, onAddNote, onUpdateNote, onDeleteNote }) => {
  const [selectedNoteId, setSelectedNoteId] = useState(null);
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('General');
  const [isEditing, setIsEditing] = useState(false);

  const categories = ['All', 'General', 'Personal', 'Work', 'Ideas', 'Journal'];

  const selectedNote = notes.find(n => n._id === selectedNoteId);

  useEffect(() => {
    if (selectedNote) {
      setTitle(selectedNote.title);
      setContent(selectedNote.content);
      setCategory(selectedNote.category || 'General');
      setIsEditing(false);
    } else {
      clearEditor();
    }
  }, [selectedNoteId, notes]);

  const clearEditor = () => {
    setTitle('');
    setContent('');
    setCategory('General');
    setIsEditing(true);
    setSelectedNoteId(null);
  };

  const handleSave = () => {
    if (!title.trim() || !content.trim()) {
      alert('Please provide both title and content for your entry.');
      return;
    }

    if (selectedNoteId) {
      onUpdateNote(selectedNoteId, { title, content, category });
      setIsEditing(false);
    } else {
      onAddNote({ title, content, category });
      clearEditor();
    }
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this entry?')) {
      onDeleteNote(selectedNoteId);
      clearEditor();
    }
  };

  const filteredNotes = notes.filter(note => {
    const matchesSearch = note.title.toLowerCase().includes(search.toLowerCase()) || 
                          note.content.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = filterCategory === 'All' || note.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="notes-container">
      <div className="notes-sidebar">
        <div className="notes-sidebar-header">
          <button className="btn btn-primary" onClick={clearEditor} style={{ width: '100%' }}>
            <Plus size={16} /> New Entry
          </button>
          
          <div className="notes-search">
            <input
              type="text"
              className="form-input"
              placeholder="Search entries..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ paddingLeft: '32px' }}
            />
            <Search size={16} className="text-light" style={{ position: 'absolute', left: '10px', top: '12px' }} />
          </div>

          <select 
            className="form-select" 
            value={filterCategory} 
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat} Entries</option>
            ))}
          </select>
        </div>

        <ul className="notes-list">
          {filteredNotes.length === 0 ? (
            <li className="text-center text-muted" style={{ padding: '24px', fontSize: '14px' }}>No entries found</li>
          ) : (
            filteredNotes.map(note => (
              <li 
                key={note._id} 
                className={`note-list-item ${selectedNoteId === note._id ? 'active' : ''}`}
                onClick={() => setSelectedNoteId(note._id)}
              >
                <div className="note-list-item-title">{note.title}</div>
                <div className="note-list-item-preview">{note.content}</div>
                <div className="note-list-item-meta">
                  <span className="note-badge">{note.category || 'General'}</span>
                  <span className="note-date">{formatDate(note.updatedAt || note.createdAt)}</span>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>

      <div className="note-editor-pane">
        {selectedNoteId && !isEditing ? (
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div className="note-editor-header">
              <div>
                <h1 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '8px', color: 'var(--text-main)' }}>{selectedNote.title}</h1>
                <div style={{ display: 'flex', gap: '16px', fontSize: '13px', color: 'var(--text-muted)' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Calendar size={14} /> {formatDate(selectedNote.createdAt)}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Folder size={14} /> {selectedNote.category || 'General'}
                  </span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button className="btn btn-secondary" onClick={() => setIsEditing(true)}>
                  <Edit3 size={16} /> Edit
                </button>
                <button className="btn btn-danger" onClick={handleDelete}>
                  <Trash2 size={16} /> Delete
                </button>
              </div>
            </div>
            <div className="note-editor-body" style={{ whiteSpace: 'pre-wrap', overflowY: 'auto', paddingRight: '8px' }}>
              {selectedNote.content}
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '16px' }}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <input
                type="text"
                className="form-input"
                placeholder="Title your entry..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                style={{ fontSize: '18px', fontWeight: '600', padding: '10px 12px' }}
              />
            </div>
            
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" style={{ marginBottom: '4px' }}>Category</label>
              <select
                className="form-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {categories.filter(c => c !== 'All').map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <textarea
              className="form-textarea note-editor-body"
              placeholder="Write down your thoughts, logs, or diary notes here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              style={{ padding: '12px', border: '1px solid var(--border)', borderRadius: 'var(--radius)', flexGrow: 1 }}
            />

            <div className="note-editor-footer">
              <div>
                {selectedNoteId && (
                  <button className="btn btn-secondary" onClick={() => setIsEditing(false)}>
                    Cancel
                  </button>
                )}
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                {selectedNoteId && (
                  <button className="btn btn-danger" onClick={handleDelete}>
                    <Trash2 size={16} /> Delete
                  </button>
                )}
                <button className="btn btn-primary" onClick={handleSave}>
                  <Save size={16} /> Save Entry
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NoteSection;
