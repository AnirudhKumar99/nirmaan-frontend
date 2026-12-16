import { useState } from 'react';
import { PAYMENT_MODES } from '../../constants/stages';
import { useAffiliates } from '../../hooks/useAffiliates';
import AffiliateCombobox from '../common/AffiliateCombobox';
import { IconClose } from '../icons/Icons';

function buildInitialState(transaction) {
  if (!transaction) {
    return {
      name: '',
      paidBy: '',
      paidTo: '',
      description: '',
      amount: '',
      date: new Date().toISOString().split('T')[0],
      mode: 'Bank Transfer',
      type: 'receivable',
    };
  }

  return {
    name: transaction.name || '',
    paidBy: transaction.paidBy || '',
    paidTo: transaction.paidTo || '',
    description: transaction.description || '',
    amount: transaction.amount ? Math.abs(transaction.amount) : '',
    date: transaction.date || '',
    mode: transaction.mode || 'Bank Transfer',
    type: transaction.type || 'receivable',
  };
}

function TransactionFormContent({ transaction, onClose, onSave }) {
  const isEdit = Boolean(transaction);
  const { affiliates } = useAffiliates(true);
  const [formData, setFormData] = useState(() => buildInitialState(transaction));
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const numericAmount = Number(formData.amount);
    if (!numericAmount || numericAmount <= 0 || !formData.date) {
      setError('Please enter a valid positive amount and date.');
      return;
    }

    if (formData.type === 'direct') {
      if (!formData.paidBy.trim() || !formData.paidTo.trim()) {
        setError('Please select both Paid By and Paid To affiliates.');
        return;
      }
    } else if (!formData.name.trim()) {
      setError('Please select an affiliate or party name.');
      return;
    }

    setSaving(true);
    setError('');
    try {
      await onSave({
        ...formData,
        amount: numericAmount,
      });
    } catch (err) {
      setError(err.message || 'Failed to save transaction.');
    } finally {
      setSaving(false);
    }
  };

  const txTypeLabel =
    formData.type === 'direct'
      ? '● Direct'
      : formData.type === 'receivable'
        ? '● Receivable'
        : '● Payment';
  const txTypeColor =
    formData.type === 'direct'
      ? 'var(--accent-primary)'
      : formData.type === 'receivable'
        ? 'var(--color-receivable)'
        : 'var(--color-payment)';

  return (
    <div className="modal-backdrop open" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3>{isEdit ? 'Edit Transaction' : 'Add Transaction'}</h3>
            <p className="subtitle" style={{ color: txTypeColor, fontWeight: 700, fontSize: '0.78rem', textTransform: 'uppercase' }}>
              {txTypeLabel}
            </p>
          </div>
          <button className="btn-close-modal" onClick={onClose} type="button">
            <IconClose />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {error && (
              <div style={{ padding: '0.65rem 0.9rem', borderRadius: '8px', background: 'var(--color-payment-pastel)', color: 'var(--color-payment)', fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.75rem' }}>
                {error}
              </div>
            )}

            {formData.type === 'direct' ? (
              <>
                <div className="form-group-full">
                  <label>Name (Paid By) <span style={{ color: 'red' }}>*</span></label>
                  <AffiliateCombobox
                    affiliates={affiliates}
                    value={formData.paidBy}
                    onChange={(val) => setFormData((prev) => ({ ...prev, paidBy: val }))}
                    placeholder="Search affiliate (paid by)..."
                  />
                </div>
                <div className="form-group-full">
                  <label>Name (Paid To) <span style={{ color: 'red' }}>*</span></label>
                  <AffiliateCombobox
                    affiliates={affiliates}
                    value={formData.paidTo}
                    onChange={(val) => setFormData((prev) => ({ ...prev, paidTo: val }))}
                    placeholder="Search affiliate (paid to)..."
                  />
                </div>
              </>
            ) : (
              <div className="form-group-full">
                <label>Name <span style={{ color: 'red' }}>*</span></label>
                <AffiliateCombobox
                  affiliates={affiliates}
                  value={formData.name}
                  onChange={(val) => setFormData((prev) => ({ ...prev, name: val }))}
                  placeholder="Search affiliates..."
                />
              </div>
            )}

            <div className="form-group-full">
              <label>Description</label>
              <input
                type="text"
                name="description"
                placeholder="Optional details"
                value={formData.description}
                onChange={handleChange}
              />
            </div>

            <div className="form-row-2">
              <div className="form-group">
                <label>Amount (&#8377;)</label>
                <input
                  type="number"
                  name="amount"
                  min="1"
                  step="any"
                  placeholder="0.00"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Date</label>
                <input type="date" name="date" value={formData.date} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-row-2">
              <div className="form-group">
                <label>Payment Mode</label>
                <select name="mode" value={formData.mode} onChange={handleChange}>
                  {PAYMENT_MODES.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Transaction Type</label>
                <select name="type" value={formData.type} onChange={handleChange}>
                  <option value="receivable">Receivable (Received)</option>
                  <option value="payment">Payment (Paid)</option>
                  <option value="direct">Direct (Both)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={saving}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving...' : isEdit ? 'Save Changes' : 'Record Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function TransactionFormModal({ isOpen, onClose, onSave, transaction = null }) {
  if (!isOpen) return null;
  return <TransactionFormContent key={transaction?.id ?? 'new'} transaction={transaction} onClose={onClose} onSave={onSave} />;
}
