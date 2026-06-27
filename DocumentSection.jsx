import React, { useRef, useState } from 'react';
import { Upload, FileText, Image, FileArchive, FileCode, File, Trash2, Download } from 'lucide-react';

const DocumentSection = ({ documents, onUploadDocument, onDeleteDocument }) => {
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  const getFileIcon = (mimeType) => {
    if (!mimeType) return File;
    if (mimeType.startsWith('image/')) return Image;
    if (mimeType.includes('pdf') || mimeType.includes('document') || mimeType.includes('text')) return FileText;
    if (mimeType.includes('zip') || mimeType.includes('tar') || mimeType.includes('rar')) return FileArchive;
    if (mimeType.includes('javascript') || mimeType.includes('json') || mimeType.includes('html') || mimeType.includes('css')) return FileCode;
    return File;
  };

  const formatFileSize = (bytes) => {
    if (!bytes) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('document', file);

    setUploading(true);
    try {
      await onUploadDocument(formData);
    } catch (error) {
      alert('Upload failed: ' + error.message);
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const triggerFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div>
      <div className="card">
        <h2 className="card-title">Upload Important Documents</h2>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          style={{ display: 'none' }}
        />
        
        <div className="upload-dropzone" onClick={triggerFileInput}>
          <Upload size={36} className="upload-icon" />
          {uploading ? (
            <p className="highlight">Uploading document...</p>
          ) : (
            <p>
              Drag and drop files here, or <span className="highlight">browse</span> to upload.
            </p>
          )}
          <p style={{ fontSize: '12px', marginTop: '4px', color: 'var(--text-muted)' }}>Supports PDF, DOCX, Images, ZIP etc. up to 10MB.</p>
        </div>
      </div>

      <div className="card">
        <h2 className="card-title">Document Vault ({documents.length})</h2>
        {documents.length === 0 ? (
          <div className="empty-state">
            <File size={40} className="empty-state-icon" />
            <p>No documents uploaded yet. Keep your important papers safe here!</p>
          </div>
        ) : (
          <div className="doc-grid">
            {documents.map((doc) => {
              const FileIconComponent = getFileIcon(doc.mimeType);
              return (
                <div key={doc._id} className="doc-card">
                  <div className="doc-card-top">
                    <FileIconComponent size={24} className="doc-file-icon" />
                    <div className="doc-info">
                      <div className="doc-name" title={doc.originalName}>
                        {doc.originalName}
                      </div>
                      <div className="doc-size">{formatFileSize(doc.size)}</div>
                    </div>
                  </div>
                  <div className="doc-card-bottom">
                    <span className="doc-date">{formatDate(doc.createdAt)}</span>
                    <div className="doc-actions">
                      <a
                        href={`/api/documents/download/${doc._id}`}
                        download
                        className="btn-icon"
                        title="Download File"
                        style={{ color: 'var(--primary)', display: 'inline-flex' }}
                      >
                        <Download size={16} />
                      </a>
                      <button
                        className="btn-icon btn-icon-danger"
                        onClick={() => {
                          if (window.confirm('Delete this file permanently?')) {
                            onDeleteDocument(doc._id);
                          }
                        }}
                        title="Delete File"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default DocumentSection;
