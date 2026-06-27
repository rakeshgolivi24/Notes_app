import React from 'react';
import { CheckSquare, BookOpen, FileText, ChevronRight } from 'lucide-react';

const Dashboard = ({ todos, notes, documents, setActiveTab }) => {
  const pendingTodos = todos.filter(t => !t.completed);

  const recentNote = notes[0];
  const nextTodo = pendingTodos[0];
  const recentDoc = documents[0];

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div>
      <div className="dashboard-grid">
        <div className="stat-card" style={{ cursor: 'pointer' }} onClick={() => setActiveTab('todos')}>
          <div className="stat-icon">
            <CheckSquare size={24} />
          </div>
          <div className="stat-info">
            <h3>Pending Tasks</h3>
            <p>{pendingTodos.length}</p>
          </div>
        </div>

        <div className="stat-card" style={{ cursor: 'pointer' }} onClick={() => setActiveTab('notes')}>
          <div className="stat-icon" style={{ backgroundColor: '#ecfdf5', color: '#059669' }}>
            <BookOpen size={24} />
          </div>
          <div className="stat-info">
            <h3>Diary Entries</h3>
            <p>{notes.length}</p>
          </div>
        </div>

        <div className="stat-card" style={{ cursor: 'pointer' }} onClick={() => setActiveTab('documents')}>
          <div className="stat-icon" style={{ backgroundColor: '#f5f3ff', color: '#7c3aed' }}>
            <FileText size={24} />
          </div>
          <div className="stat-info">
            <h3>Documents Vault</h3>
            <p>{documents.length}</p>
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="card-title">Workspace Overview</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
            <div>
              <div style={{ fontWeight: '600', fontSize: '11px', color: 'var(--text-muted)', marginBottom: '4px', letterSpacing: '0.5px' }}>RECENT DIARY ENTRY</div>
              {recentNote ? (
                <div>
                  <span style={{ fontWeight: '500', fontSize: '14px' }}>{recentNote.title}</span>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)', marginLeft: '12px' }}>{formatDate(recentNote.updatedAt || recentNote.createdAt)}</span>
                </div>
              ) : (
                <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>No diary entries written yet.</span>
              )}
            </div>
            <button className="btn btn-secondary" onClick={() => setActiveTab('notes')} style={{ padding: '6px 12px', fontSize: '13px' }}>
              Write <ChevronRight size={14} style={{ marginLeft: '4px' }} />
            </button>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
            <div>
              <div style={{ fontWeight: '600', fontSize: '11px', color: 'var(--text-muted)', marginBottom: '4px', letterSpacing: '0.5px' }}>NEXT TASK TO-DO</div>
              {nextTodo ? (
                <span style={{ fontWeight: '500', fontSize: '14px' }}>{nextTodo.text}</span>
              ) : (
                <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>All tasks completed!</span>
              )}
            </div>
            <button className="btn btn-secondary" onClick={() => setActiveTab('todos')} style={{ padding: '6px 12px', fontSize: '13px' }}>
              View Tasks <ChevronRight size={14} style={{ marginLeft: '4px' }} />
            </button>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
            <div>
              <div style={{ fontWeight: '600', fontSize: '11px', color: 'var(--text-muted)', marginBottom: '4px', letterSpacing: '0.5px' }}>RECENTLY UPLOADED DOCUMENT</div>
              {recentDoc ? (
                <div>
                  <span style={{ fontWeight: '500', fontSize: '14px' }}>{recentDoc.originalName}</span>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)', marginLeft: '12px' }}>{formatDate(recentDoc.createdAt)}</span>
                </div>
              ) : (
                <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>No documents saved yet.</span>
              )}
            </div>
            <button className="btn btn-secondary" onClick={() => setActiveTab('documents')} style={{ padding: '6px 12px', fontSize: '13px' }}>
              Upload File <ChevronRight size={14} style={{ marginLeft: '4px' }} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
