import { useState } from 'react';
import { attachmentsApi } from '../../api/attachments';
import { IconFile, IconPaperclip, IconTrash } from '../icons/Icons';

const MAX_ATTACHMENTS = 5;
const MAX_SIZE_BYTES = 10 * 1024 * 1024;

export default function ProjectAttachments({
  projectId,
  attachments,
  onUploaded,
  onRequestDelete,
}) {
  const [isUploading, setIsUploading] = useState(false);

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_SIZE_BYTES) {
      alert('File size exceeds 10MB limit.');
      e.target.value = '';
      return;
    }
    if (attachments.length >= MAX_ATTACHMENTS) {
      alert(`Maximum ${MAX_ATTACHMENTS} attachments allowed per project.`);
      e.target.value = '';
      return;
    }

    setIsUploading(true);
    try {
      const created = await attachmentsApi.upload(projectId, file);
      onUploaded(created);
    } catch (err) {
      alert(err.message || 'Upload failed.');
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div style={{ gridColumn: '1 / -1', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Project Attachments
        </span>
        <label
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.4rem 0.8rem',
            background: attachments.length >= MAX_ATTACHMENTS ? '#e2e8f0' : 'var(--accent-light)',
            color: attachments.length >= MAX_ATTACHMENTS ? '#94a3b8' : 'var(--accent-primary)',
            borderRadius: '20px',
            cursor: attachments.length >= MAX_ATTACHMENTS ? 'not-allowed' : 'pointer',
            fontSize: '0.85rem',
            fontWeight: 600,
            transition: 'all 0.2s ease',
          }}
        >
          <IconPaperclip />
          {isUploading ? 'Uploading...' : 'Upload File'}
          <input
            type="file"
            style={{ display: 'none' }}
            onChange={handleUpload}
            disabled={attachments.length >= MAX_ATTACHMENTS || isUploading}
          />
        </label>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
          ({attachments.length}/{MAX_ATTACHMENTS}) Max 10MB each
        </span>
      </div>

      {attachments.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'nowrap', gap: '0.8rem', marginTop: '0.25rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
          {attachments.map((att) => (
            <div
              key={att.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.5rem',
                background: '#fff',
                border: '1px solid #e2e8f0',
                borderRadius: '20px',
                padding: '0.4rem 0.8rem',
                flex: '1 1 0',
                minWidth: '140px',
                maxWidth: '200px',
                fontSize: '0.8rem',
                color: 'var(--text-primary)',
                boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
              }}
            >
              <a
                href={attachmentsApi.downloadUrl(att.id)}
                target="_blank"
                rel="noreferrer"
                style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', textDecoration: 'none', color: 'inherit', overflow: 'hidden' }}
                title="Download"
              >
                <IconFile style={{ color: 'var(--accent-primary)', flexShrink: 0 }} />
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {att.original_filename}
                </span>
              </a>
              <button
                type="button"
                onClick={() => onRequestDelete(att.id)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#ef4444',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0.2rem',
                  flexShrink: 0,
                }}
                title="Delete"
              >
                <IconTrash size={13} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
