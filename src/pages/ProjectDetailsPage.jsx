import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { attachmentsApi } from '../api/attachments';
import { projectsApi } from '../api/projects';
import { transactionsApi } from '../api/transactions';
import { useStats } from '../hooks/useStats';
import ConfirmModal from '../components/common/ConfirmModal';
import { IconArrowLeft } from '../components/icons/Icons';
import TransactionFormModal from '../components/modals/TransactionFormModal';
import BalanceVisualizer from '../components/project/BalanceVisualizer';
import ProjectHero from '../components/project/ProjectHero';
import TransactionLedger from '../components/project/TransactionLedger';

export default function ProjectDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { refreshStats } = useStats();

  const [project, setProject] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [attachments, setAttachments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [isTxModalOpen, setIsTxModalOpen] = useState(false);
  const [editingTx, setEditingTx] = useState(null);
  const [confirmState, setConfirmState] = useState(null);

  const loadProjectData = useCallback(async () => {
    try {
      const [projectData, txData, attData] = await Promise.all([
        projectsApi.get(id),
        transactionsApi.list(id),
        attachmentsApi.list(id),
      ]);
      setProject(projectData);
      setTransactions(txData);
      setAttachments(attData);
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to load project.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      projectsApi.get(id),
      transactionsApi.list(id),
      attachmentsApi.list(id),
    ])
      .then(([projectData, txData, attData]) => {
        if (cancelled) return;
        setProject(projectData);
        setTransactions(txData);
        setAttachments(attData);
        setError('');
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || 'Failed to load project.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  const handleUpdateStage = async (stageIndex) => {
    const updated = await projectsApi.updateStage(id, stageIndex);
    setProject(updated);
    await refreshStats();
  };

  const handleSaveTransaction = async (formData) => {
    if (editingTx) {
      await transactionsApi.update(id, editingTx.id, formData);
      setEditingTx(null);
    } else {
      await transactionsApi.create(id, formData);
      setIsTxModalOpen(false);
    }
    await Promise.all([loadProjectData(), refreshStats()]);
  };

  const requestDeleteTransaction = (tx) => {
    setConfirmState({
      title: 'Delete Transaction',
      message: 'Delete this transaction? This cannot be undone.',
      onConfirm: async () => {
        await transactionsApi.remove(id, tx.id);
        setConfirmState(null);
        await Promise.all([loadProjectData(), refreshStats()]);
      },
    });
  };

  const requestDeleteAttachment = (attachmentId) => {
    setConfirmState({
      title: 'Delete Attachment',
      message: 'Are you sure you want to delete this attachment? This action cannot be undone.',
      onConfirm: async () => {
        await attachmentsApi.remove(attachmentId);
        setAttachments((prev) => prev.filter((a) => a.id !== attachmentId));
        setConfirmState(null);
      },
    });
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner" />
        Loading project details…
      </div>
    );
  }

  if (error || !project) {
    return (
      <section className="app-view active">
        <div className="view-header-detail">
          <button className="btn-back" onClick={() => navigate('/')}>
            <IconArrowLeft />
            Back to Projects
          </button>
        </div>
        <div className="empty-state" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
          {error || 'Project not found.'}
        </div>
      </section>
    );
  }

  const sumReceivables = transactions
    .filter((t) => t.type === 'receivable' || (t.type === 'direct' && t.amount > 0))
    .reduce((sum, t) => sum + t.amount, 0);

  const sumPayments = transactions
    .filter((t) => t.type === 'payment' || (t.type === 'direct' && t.amount < 0))
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  return (
    <section id="view-project-details" className="app-view active">
      <div className="view-header-detail">
        <button className="btn-back" onClick={() => navigate('/')}>
          <IconArrowLeft />
          Back to Projects
        </button>
      </div>

      <ProjectHero
        project={project}
        sumReceivables={sumReceivables}
        attachments={attachments}
        onAttachmentUploaded={(created) => setAttachments((prev) => [created, ...prev])}
        onRequestDeleteAttachment={requestDeleteAttachment}
        onUpdateStage={handleUpdateStage}
      />

      <BalanceVisualizer sumReceivables={sumReceivables} sumPayments={sumPayments} />

      <TransactionLedger
        projectName={project.name}
        transactions={transactions}
        onAddClick={() => setIsTxModalOpen(true)}
        onEditClick={(tx) => setEditingTx(tx)}
        onDeleteClick={requestDeleteTransaction}
      />

      <TransactionFormModal
        isOpen={isTxModalOpen || Boolean(editingTx)}
        transaction={editingTx}
        onClose={() => {
          setIsTxModalOpen(false);
          setEditingTx(null);
        }}
        onSave={handleSaveTransaction}
      />

      <ConfirmModal
        isOpen={Boolean(confirmState)}
        title={confirmState?.title}
        message={confirmState?.message}
        onConfirm={confirmState?.onConfirm}
        onCancel={() => setConfirmState(null)}
      />
    </section>
  );
}
