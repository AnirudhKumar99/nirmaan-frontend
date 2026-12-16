import { IconClose } from '../icons/Icons';

export default function ConfirmModal({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel,
  confirmText = 'Confirm',
  confirmColor = 'btn-red-solid',
  loading = false,
}) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop open" style={{ zIndex: 1100 }} onClick={onCancel}>
      <div className="modal-card" style={{ maxWidth: '400px' }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{title}</h3>
          <button className="btn-close-modal" onClick={onCancel} type="button">
            <IconClose />
          </button>
        </div>
        <div className="modal-body" style={{ padding: '1.5rem', color: 'var(--text-secondary)' }}>
          {message}
        </div>
        <div className="modal-footer">
          <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={loading}>
            Cancel
          </button>
          <button type="button" className={`btn ${confirmColor}`} onClick={onConfirm} disabled={loading}>
            {loading ? 'Processing...' : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
