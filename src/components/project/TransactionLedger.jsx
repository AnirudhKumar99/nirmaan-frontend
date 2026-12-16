import { useState } from 'react';
import { downloadCsv } from '../../utils/csv';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { IconDownload, IconEdit, IconPlus, IconTrash } from '../icons/Icons';

const FILTER_OPTIONS = [
  { id: 'all', label: 'All Transactions' },
  { id: 'receivable', label: 'Receivables (Received)' },
  { id: 'payment', label: 'Payments (Paid)' },
  { id: 'direct', label: 'Direct Payments' },
];

export default function TransactionLedger({
  projectName,
  transactions,
  onAddClick,
  onEditClick,
  onDeleteClick,
}) {
  const [filter, setFilter] = useState('all');

  const filteredTransactions = transactions.filter((t) => {
    if (filter === 'all') return true;
    if (filter === 'direct') return t.type === 'direct' && t.amount > 0;
    return t.type === filter;
  });

  const handleExport = () => {
    const headers = ['Date', 'Name', 'Description', 'Mode', 'Type', 'Amount'];
    const rows = filteredTransactions.map((t) => [
      t.date,
      t.type === 'direct' && t.partner_name ? `${t.name} -> ${t.partner_name}` : t.name,
      t.description || '',
      t.mode,
      t.type === 'receivable' ? 'Received' : t.type === 'payment' ? 'Paid' : 'Direct',
      t.amount,
    ]);
    downloadCsv(`${projectName.replace(/\s+/g, '_')}_ledger.csv`, headers, rows);
  };

  const buildEditPayload = (tx) => {
    if (tx.type !== 'direct') return tx;
    const isPositive = tx.amount > 0;
    return {
      ...tx,
      paidBy: isPositive ? tx.name : tx.partner_name || '',
      paidTo: isPositive ? tx.partner_name || '' : tx.name,
    };
  };

  return (
    <div
      className="ledger-section"
      style={{
        marginTop: '2rem',
        background: 'var(--bg-secondary)',
        borderRadius: '15px',
        padding: '1.5rem',
        boxShadow: 'var(--flat-shadow)',
        border: 'var(--flat-border)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h3>Transaction Ledger</h3>
        <button
          className="btn btn-primary"
          style={{ boxShadow: 'var(--flat-shadow-hover)', padding: '0.5rem 1.5rem', minWidth: '150px', whiteSpace: 'nowrap' }}
          onClick={onAddClick}
        >
          <IconPlus />
          Add Transaction
        </button>
      </div>

      <div className="ledger-filters" style={{ marginBottom: '1.5rem' }}>
        {FILTER_OPTIONS.map((opt) => (
          <button
            key={opt.id}
            className={`filter-chip ${filter === opt.id ? 'active' : ''}`}
            onClick={() => setFilter(opt.id)}
          >
            {opt.label}
          </button>
        ))}

        <button
          className="btn btn-sm btn-secondary"
          style={{ marginLeft: 'auto', boxShadow: 'var(--flat-shadow)', color: 'var(--text-secondary)' }}
          onClick={handleExport}
          disabled={filteredTransactions.length === 0}
        >
          <IconDownload style={{ marginRight: 4, display: 'inline', verticalAlign: 'text-bottom' }} />
          Export to Excel
        </button>
      </div>

      <table className="ledger-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Description</th>
            <th>Mode</th>
            <th>Type</th>
            <th className="text-right">Amount</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {filteredTransactions.map((t) => {
            const isRec = t.type === 'receivable' || (t.type === 'direct' && t.amount > 0);
            const isDirectView = filter === 'direct' && t.type === 'direct';
            const displayName = isDirectView && t.partner_name ? `${t.name} ➔ ${t.partner_name}` : t.name;

            const badgeBg = isDirectView
              ? 'rgba(0,0,0,0.05)'
              : isRec
                ? 'rgba(140, 187, 165, 0.15)'
                : 'rgba(214, 168, 146, 0.15)';
            const badgeColor = isDirectView
              ? 'var(--text-primary)'
              : isRec
                ? 'var(--color-receivable)'
                : 'var(--color-payment)';
            const badgeBorder = isDirectView
              ? 'rgba(0,0,0,0.1)'
              : isRec
                ? 'rgba(140, 187, 165, 0.25)'
                : 'rgba(214, 168, 146, 0.25)';

            const amountPrefix = isDirectView ? '' : isRec ? '+' : '-';
            const amountColorClass = isDirectView ? '' : isRec ? 'text-green' : 'text-red';

            return (
              <tr key={t.id}>
                <td>{formatDate(t.date)}</td>
                <td>
                  <strong>{displayName}</strong>
                  {t.description && (
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                      {t.description}
                    </div>
                  )}
                </td>
                <td><span className="tx-mode">{t.mode}</span></td>
                <td>
                  <span
                    className="badge-type"
                    style={{ background: badgeBg, color: badgeColor, borderColor: badgeBorder }}
                  >
                    {t.type === 'direct' ? 'Direct' : isRec ? 'Received' : 'Paid'}
                  </span>
                </td>
                <td className={`text-right tx-amount ${amountColorClass}`}>
                  {amountPrefix}{formatCurrency(Math.abs(t.amount))}
                </td>
                <td style={{ textAlign: 'right' }}>
                  <div style={{ display: 'flex', gap: '0.3rem', justifyContent: 'flex-end' }}>
                    <button
                      title="Edit"
                      onClick={() => onEditClick(buildEditPayload(t))}
                      style={{
                        padding: '0.25rem 0.4rem',
                        borderRadius: '5px',
                        border: 'var(--flat-border)',
                        background: 'var(--bg-surface)',
                        cursor: 'pointer',
                        color: 'var(--text-secondary)',
                        display: 'flex',
                        alignItems: 'center',
                      }}
                    >
                      <IconEdit size={13} />
                    </button>
                    <button
                      title="Delete"
                      onClick={() => onDeleteClick(t)}
                      style={{
                        padding: '0.25rem 0.4rem',
                        borderRadius: '5px',
                        border: `1px solid ${isRec ? 'var(--color-receivable-pastel)' : 'var(--color-payment-pastel)'}`,
                        background: isRec ? 'var(--color-receivable-pastel)' : 'var(--color-payment-pastel)',
                        cursor: 'pointer',
                        color: isRec ? 'var(--color-receivable)' : 'var(--color-payment)',
                        display: 'flex',
                        alignItems: 'center',
                      }}
                    >
                      <IconTrash size={13} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {filteredTransactions.length === 0 && (
        <div className="empty-state" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
          No transactions found.
        </div>
      )}
    </div>
  );
}
