import { useState } from 'react';
import { affiliatesApi } from '../api/affiliates';
import { useAffiliates } from '../hooks/useAffiliates';
import { downloadCsv } from '../utils/csv';
import { formatCurrency, formatDate } from '../utils/formatters';
import ConfirmModal from '../components/common/ConfirmModal';
import AffiliateModal from '../components/modals/AffiliateModal';
import {
  IconBank,
  IconCard,
  IconChevronDown,
  IconDownload,
  IconEdit,
  IconPhone,
  IconPlus,
  IconSearch,
  IconTrash,
} from '../components/icons/Icons';

export default function BusinessAffiliatesPage() {
  const { affiliates, refresh: refreshAffiliates } = useAffiliates();
  const [expandedId, setExpandedId] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loadingTx, setLoadingTx] = useState(false);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingAffiliate, setEditingAffiliate] = useState(null);
  const [deleteTargetId, setDeleteTargetId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchTransactions = async (affiliateId) => {
    setLoadingTx(true);
    try {
      const data = await affiliatesApi.listTransactions(affiliateId);
      setTransactions(data);
    } catch (err) {
      console.error('Failed to load affiliate transactions:', err);
    } finally {
      setLoadingTx(false);
    }
  };

  const toggleAccordion = (id) => {
    if (expandedId === id) {
      setExpandedId(null);
      setTransactions([]);
    } else {
      setExpandedId(id);
      fetchTransactions(id);
    }
  };

  const handleSaveAffiliate = async (payload) => {
    if (editingAffiliate) {
      await affiliatesApi.update(editingAffiliate.id, payload);
      setEditingAffiliate(null);
    } else {
      await affiliatesApi.create(payload);
      setIsCreateOpen(false);
    }
    await refreshAffiliates();
  };

  const handleConfirmDelete = async () => {
    if (!deleteTargetId) return;
    try {
      await affiliatesApi.remove(deleteTargetId);
      if (expandedId === deleteTargetId) {
        setExpandedId(null);
        setTransactions([]);
      }
      setDeleteTargetId(null);
      await refreshAffiliates();
    } catch (err) {
      alert(err.message || 'Failed to delete affiliate.');
    }
  };

  const exportTransactions = (affiliate) => {
    if (transactions.length === 0) return;
    const headers = ['Date', 'Project', 'Owner', 'Description', 'Mode', 'Type', 'Amount'];
    const rows = transactions.map((t) => [
      t.date,
      t.project_name || '',
      t.project_owner || '',
      t.description || '',
      t.mode,
      t.type === 'receivable' ? 'Received' : t.type === 'payment' ? 'Paid' : 'Direct',
      t.amount,
    ]);
    downloadCsv(`${affiliate.name.replace(/\s+/g, '_')}_transactions.csv`, headers, rows);
  };

  const filteredAffiliates = affiliates.filter((a) => {
    const q = searchQuery.toLowerCase();
    return (
      a.name.toLowerCase().includes(q) ||
      (a.shop_name || '').toLowerCase().includes(q) ||
      (a.service || '').toLowerCase().includes(q)
    );
  });

  return (
    <section className="app-view active">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Business Affiliates</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
            {affiliates.length} affiliates registered
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <IconSearch
              style={{
                position: 'absolute',
                left: 10,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)',
              }}
            />
            <input
              type="text"
              placeholder="Search affiliates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '220px',
                background: 'var(--bg-secondary)',
                border: 'var(--flat-border)',
                borderRadius: '8px',
                padding: '0.5rem 0.75rem 0.5rem 2.2rem',
                fontSize: '0.85rem',
                color: 'var(--text-main)',
              }}
            />
          </div>
          <button className="btn btn-primary" onClick={() => setIsCreateOpen(true)} style={{ whiteSpace: 'nowrap' }}>
            <IconPlus />
            Add Affiliate
          </button>
        </div>
      </div>

      <div className="affiliates-list">
        {filteredAffiliates.map((a) => (
          <div key={a.id} className={`affiliate-card ${expandedId === a.id ? 'expanded' : ''}`}>
            <div className="affiliate-card-header" onClick={() => toggleAccordion(a.id)}>
              <div
                className="affiliate-avatar"
                style={{
                  background: a.type === 'Owner' ? 'var(--accent-primary-light)' : 'var(--color-payment-pastel)',
                  color: a.type === 'Owner' ? 'var(--accent-primary)' : 'var(--color-payment)',
                }}
              >
                {a.name.split(' ').filter(Boolean).map((n) => n[0]).join('').slice(0, 2).toUpperCase()}
              </div>

              <div className="affiliate-info">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <strong style={{ fontSize: '1rem' }}>{a.name}</strong>
                  <span
                    className="badge-type"
                    style={{
                      background: a.type === 'Owner' ? 'rgba(62,196,154,0.12)' : 'rgba(224,125,82,0.12)',
                      color: a.type === 'Owner' ? 'var(--accent-primary)' : 'var(--color-payment)',
                      borderColor: a.type === 'Owner' ? 'rgba(62,196,154,0.25)' : 'rgba(224,125,82,0.25)',
                      fontSize: '0.65rem',
                    }}
                  >
                    {a.type}
                  </span>
                </div>
                {a.shop_name && <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{a.shop_name}</div>}
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                  {a.service || '—'}
                </div>
              </div>

              <div className="affiliate-meta">
                {a.phone && (
                  <span className="affiliate-meta-item">
                    <IconPhone />
                    {a.phone}
                  </span>
                )}
                {a.upi_id && (
                  <span className="affiliate-meta-item">
                    <IconCard />
                    {a.upi_id}
                  </span>
                )}
                {a.bank_accounts && a.bank_accounts.length > 0 && (
                  <span className="affiliate-meta-item" style={{ color: 'var(--accent-primary)' }}>
                    <IconBank />
                    {a.bank_accounts.length} Bank {a.bank_accounts.length === 1 ? 'Account' : 'Accounts'}
                  </span>
                )}
              </div>

              <div className="affiliate-actions" onClick={(e) => e.stopPropagation()}>
                <button
                  title="Edit"
                  onClick={() => setEditingAffiliate(a)}
                  style={{
                    padding: '0.3rem 0.45rem',
                    borderRadius: '6px',
                    border: 'var(--flat-border)',
                    background: 'var(--bg-surface)',
                    cursor: 'pointer',
                    color: 'var(--text-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <IconEdit />
                </button>
                <button
                  title="Delete"
                  onClick={() => setDeleteTargetId(a.id)}
                  style={{
                    padding: '0.3rem 0.45rem',
                    borderRadius: '6px',
                    border: '1px solid var(--color-payment-pastel)',
                    background: 'var(--color-payment-pastel)',
                    cursor: 'pointer',
                    color: 'var(--color-payment)',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <IconTrash />
                </button>
              </div>

              <div className="accordion-chevron" style={{ transform: expandedId === a.id ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                <IconChevronDown />
              </div>
            </div>

            {expandedId === a.id && (
              <div className="affiliate-accordion-body">
                {a.bank_accounts && a.bank_accounts.length > 0 && (
                  <div className="affiliate-bank-details">
                    <h4 style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      Banking Details
                    </h4>
                    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                      {a.bank_accounts.map((b, i) => (
                        <div key={i} className="bank-chip">
                          <div style={{ fontWeight: 600, fontSize: '0.82rem' }}>{b.bank_name}</div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>A/C: {b.account_number}</div>
                          {b.ifsc_code && <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>IFSC: {b.ifsc_code}</div>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div style={{ marginTop: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <h4 style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      Transaction History ({transactions.length})
                    </h4>
                    {transactions.length > 0 && (
                      <button
                        className="btn btn-sm btn-secondary"
                        onClick={() => exportTransactions(a)}
                        style={{ fontSize: '0.72rem', padding: '0.25rem 0.6rem' }}
                      >
                        <IconDownload size={12} style={{ marginRight: 4, display: 'inline', verticalAlign: 'text-bottom' }} />
                        Export to Excel
                      </button>
                    )}
                  </div>

                  {loadingTx ? (
                    <div style={{ textAlign: 'center', padding: '1rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                      Loading transactions...
                    </div>
                  ) : transactions.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '1rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                      No transactions found for this affiliate.
                    </div>
                  ) : (
                    <table className="ledger-table" style={{ fontSize: '0.82rem' }}>
                      <thead>
                        <tr>
                          <th>Date</th>
                          <th>Project</th>
                          <th>Owner</th>
                          <th>Description</th>
                          <th>Mode</th>
                          <th>Type</th>
                          <th className="text-right">Amount</th>
                        </tr>
                      </thead>
                      <tbody>
                        {transactions.map((t) => {
                          const isRec = t.type === 'receivable' || (t.type === 'direct' && t.amount > 0);
                          return (
                            <tr key={t.id}>
                              <td>{formatDate(t.date)}</td>
                              <td><strong style={{ color: 'var(--accent-primary)' }}>{t.project_name}</strong></td>
                              <td style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>{t.project_owner || '—'}</td>
                              <td>{t.description || '—'}</td>
                              <td><span className="tx-mode">{t.mode}</span></td>
                              <td>
                                <span
                                  className="badge-type"
                                  style={{
                                    background: isRec ? 'rgba(140,187,165,0.15)' : 'rgba(214,168,146,0.15)',
                                    color: isRec ? 'var(--color-receivable)' : 'var(--color-payment)',
                                    borderColor: isRec ? 'rgba(140,187,165,0.25)' : 'rgba(214,168,146,0.25)',
                                    fontSize: '0.68rem',
                                  }}
                                >
                                  {t.type === 'direct' ? 'Direct' : isRec ? 'Received' : 'Paid'}
                                </span>
                              </td>
                              <td className={`text-right tx-amount ${isRec ? 'text-green' : 'text-red'}`}>
                                {isRec ? '+' : '-'}{formatCurrency(Math.abs(t.amount))}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                      <tfoot>
                        <tr style={{ fontWeight: 700, borderTop: '2px solid var(--bg-surface-inset)' }}>
                          <td colSpan="6" style={{ textAlign: 'right', paddingRight: '1rem' }}>Total:</td>
                          <td className="text-right">
                            {formatCurrency(transactions.reduce((s, t) => s + Math.abs(t.amount), 0))}
                          </td>
                        </tr>
                      </tfoot>
                    </table>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}

        {filteredAffiliates.length === 0 && (
          <div className="empty-state" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
            {searchQuery ? 'No affiliates match your search.' : 'No affiliates yet. Add your first business affiliate!'}
          </div>
        )}
      </div>

      <AffiliateModal
        isOpen={isCreateOpen || Boolean(editingAffiliate)}
        affiliate={editingAffiliate}
        onClose={() => {
          setIsCreateOpen(false);
          setEditingAffiliate(null);
        }}
        onSave={handleSaveAffiliate}
      />

      <ConfirmModal
        isOpen={Boolean(deleteTargetId)}
        title="Delete Affiliate"
        message="Delete this affiliate? This cannot be undone."
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTargetId(null)}
      />
    </section>
  );
}
