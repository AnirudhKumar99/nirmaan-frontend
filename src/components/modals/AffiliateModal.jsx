import { useState } from 'react';
import { IconBank, IconClose, IconMinus } from '../icons/Icons';

const EMPTY_BANK = { bank_name: '', account_number: '', ifsc_code: '' };

function buildInitialState(affiliate) {
  if (!affiliate) {
    return {
      name: '',
      shop_name: '',
      service: '',
      type: 'Vendor',
      phone: '',
      upi_id: '',
      bank_accounts: [{ ...EMPTY_BANK }],
    };
  }
  return {
    name: affiliate.name || '',
    shop_name: affiliate.shop_name || '',
    service: affiliate.service || '',
    type: affiliate.type || 'Vendor',
    phone: affiliate.phone || '',
    upi_id: affiliate.upi_id || '',
    bank_accounts:
      affiliate.bank_accounts && affiliate.bank_accounts.length > 0
        ? affiliate.bank_accounts.map((b) => ({
            bank_name: b.bank_name,
            account_number: b.account_number,
            ifsc_code: b.ifsc_code || '',
          }))
        : [{ ...EMPTY_BANK }],
  };
}

function AffiliateFormContent({ affiliate, onClose, onSave }) {
  const isEdit = Boolean(affiliate);
  const [formData, setFormData] = useState(() => buildInitialState(affiliate));
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleBankChange = (index, field, value) => {
    setFormData((prev) => ({
      ...prev,
      bank_accounts: prev.bank_accounts.map((bank, i) =>
        i === index ? { ...bank, [field]: value } : bank
      ),
    }));
  };

  const addBankAccount = () => {
    setFormData((prev) => ({
      ...prev,
      bank_accounts: [...prev.bank_accounts, { ...EMPTY_BANK }],
    }));
  };

  const removeBankAccount = (index) => {
    setFormData((prev) => ({
      ...prev,
      bank_accounts: prev.bank_accounts.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.type) {
      setError('Name and Type are required.');
      return;
    }

    setSaving(true);
    setError('');
    try {
      const cleanBanks = formData.bank_accounts.filter((b) => b.bank_name.trim() && b.account_number.trim());
      await onSave({ ...formData, bank_accounts: cleanBanks });
    } catch (err) {
      setError(err.message || 'Failed to save affiliate.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-backdrop open" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{isEdit ? 'Edit Affiliate' : 'Add New Affiliate'}</h3>
          <button className="btn-close-modal" onClick={onClose} type="button">
            <IconClose />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {error && (
              <div style={{ padding: '0.65rem 0.9rem', borderRadius: '8px', background: 'var(--color-payment-pastel)', color: 'var(--color-payment)', fontSize: '0.84rem', fontWeight: 600 }}>
                {error}
              </div>
            )}

            <div style={{ display: 'flex', gap: '1rem' }}>
              <div className="form-group" style={{ flex: 2 }}>
                <label>Name <span style={{ color: 'red' }}>*</span></label>
                <input
                  type="text"
                  name="name"
                  placeholder="e.g. Sai Building Materials"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group" style={{ flex: 1 }}>
                <label>Type <span style={{ color: 'red' }}>*</span></label>
                <select name="type" value={formData.type} onChange={handleChange}>
                  <option value="Vendor">Vendor</option>
                  <option value="Owner">Owner</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <div className="form-group" style={{ flex: 1 }}>
                <label>Shop Name</label>
                <input
                  type="text"
                  name="shop_name"
                  placeholder="e.g. Sai Enterprises"
                  value={formData.shop_name}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group" style={{ flex: 1 }}>
                <label>Service</label>
                <input
                  type="text"
                  name="service"
                  placeholder="e.g. Cement & Sand supply"
                  value={formData.service}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <div className="form-group" style={{ flex: 1 }}>
                <label>Phone Number</label>
                <input
                  type="text"
                  name="phone"
                  placeholder="e.g. +91 94401 55001"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group" style={{ flex: 1 }}>
                <label>UPI ID</label>
                <input
                  type="text"
                  name="upi_id"
                  placeholder="e.g. business@ybl"
                  value={formData.upi_id}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="affiliate-bank-section">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                <label style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-main)' }}>
                  <IconBank size={14} style={{ marginRight: 6, verticalAlign: 'text-bottom' }} />
                  Banking Details
                </label>
                <button
                  type="button"
                  className="btn btn-sm btn-secondary"
                  onClick={addBankAccount}
                  style={{ fontSize: '0.75rem', padding: '0.25rem 0.6rem' }}
                >
                  + Add Bank
                </button>
              </div>
              {formData.bank_accounts.map((bank, index) => (
                <div
                  key={index}
                  style={{
                    display: 'flex',
                    gap: '0.5rem',
                    alignItems: 'flex-end',
                    marginBottom: '0.5rem',
                    background: 'var(--bg-surface)',
                    borderRadius: '8px',
                    padding: '0.6rem',
                    border: 'var(--flat-border)',
                  }}
                >
                  <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
                    {index === 0 && <label style={{ fontSize: '0.72rem' }}>Bank Name</label>}
                    <input
                      type="text"
                      placeholder="Bank name"
                      value={bank.bank_name}
                      onChange={(e) => handleBankChange(index, 'bank_name', e.target.value)}
                    />
                  </div>
                  <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
                    {index === 0 && <label style={{ fontSize: '0.72rem' }}>Account Number</label>}
                    <input
                      type="text"
                      placeholder="Account number"
                      value={bank.account_number}
                      onChange={(e) => handleBankChange(index, 'account_number', e.target.value)}
                    />
                  </div>
                  <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
                    {index === 0 && <label style={{ fontSize: '0.72rem' }}>IFSC Code</label>}
                    <input
                      type="text"
                      placeholder="IFSC code"
                      value={bank.ifsc_code}
                      onChange={(e) => handleBankChange(index, 'ifsc_code', e.target.value)}
                    />
                  </div>
                  {formData.bank_accounts.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeBankAccount(index)}
                      style={{
                        padding: '0.35rem',
                        borderRadius: '6px',
                        border: '1px solid rgba(224,125,82,0.3)',
                        background: 'rgba(224,125,82,0.1)',
                        color: 'var(--color-payment)',
                        cursor: 'pointer',
                        flexShrink: 0,
                      }}
                    >
                      <IconMinus />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={saving}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving...' : isEdit ? 'Save Changes' : 'Add Affiliate'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AffiliateModal({ isOpen, onClose, onSave, affiliate = null }) {
  if (!isOpen) return null;
  return <AffiliateFormContent key={affiliate?.id ?? 'new'} affiliate={affiliate} onClose={onClose} onSave={onSave} />;
}
