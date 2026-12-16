import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import { projectsApi } from '../api/projects';
import { CONSTRUCTION_STAGES } from '../constants/stages';
import { useStats } from '../hooks/useStats';
import { formatCurrency } from '../utils/formatters';
import ConfirmModal from '../components/common/ConfirmModal';
import ProjectFormModal from '../components/modals/ProjectFormModal';
import { IconEdit, IconLocation, IconTrash } from '../components/icons/Icons';

const CARD_STYLE = {
  background: 'var(--bg-secondary)',
  border: 'var(--flat-border)',
  borderRadius: '16px',
  padding: '1.25rem',
  boxShadow: 'var(--flat-shadow)',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
};

export default function DashboardPage() {
  const navigate = useNavigate();
  const { setHeaderActions } = useOutletContext();
  const { stats, refreshStats } = useStats();

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [deleteTargetId, setDeleteTargetId] = useState(null);

  const loadProjects = useCallback(async () => {
    try {
      const data = await projectsApi.list();
      setProjects(data);
    } catch (err) {
      console.error('Failed to load projects:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    projectsApi
      .list()
      .then((data) => {
        if (!cancelled) setProjects(data);
      })
      .catch((err) => console.error('Failed to load projects:', err))
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    setHeaderActions({ onNewProject: () => setIsCreateOpen(true) });
    return () => setHeaderActions(null);
  }, [setHeaderActions]);

  const handleSaveProject = async (payload) => {
    if (editingProject) {
      await projectsApi.update(editingProject.id, payload);
      setEditingProject(null);
    } else {
      await projectsApi.create(payload);
      setIsCreateOpen(false);
    }
    await Promise.all([loadProjects(), refreshStats()]);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTargetId) return;
    try {
      await projectsApi.remove(deleteTargetId);
      setDeleteTargetId(null);
      await Promise.all([loadProjects(), refreshStats()]);
    } catch (err) {
      alert(err.message || 'Failed to delete project.');
    }
  };

  const totalBudget = projects.reduce((sum, p) => sum + (p.initial_budget || 0), 0);

  return (
    <div id="view-dashboard" className="app-view active">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem', marginBottom: '2rem' }}>
        <div style={CARD_STYLE}>
          <div>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Total Portfolio Value
            </span>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800, margin: '0.5rem 0 0.25rem', color: 'var(--text-main)' }}>
              {formatCurrency(totalBudget)}
            </h2>
          </div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Combined Contract Budgets</span>
        </div>

        <div style={CARD_STYLE}>
          <div>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Net Portfolio Balance
            </span>
            <h2 className={stats.net_balance >= 0 ? 'text-green' : 'text-red'} style={{ fontSize: '1.75rem', fontWeight: 800, margin: '0.5rem 0 0.25rem' }}>
              {formatCurrency(stats.net_balance)}
            </h2>
          </div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Cash Surplus / Deficit</span>
        </div>

        <div style={{ ...CARD_STYLE, borderLeft: '4px solid var(--color-receivable)', position: 'relative', overflow: 'hidden' }}>
          <div>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Total Receivables
            </span>
            <h2 className="text-green" style={{ fontSize: '1.75rem', fontWeight: 800, margin: '0.5rem 0 0.25rem' }}>
              {formatCurrency(stats.total_receivables)}
            </h2>
          </div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Total Inflow Recorded</span>
          <div style={{ position: 'absolute', right: 0, bottom: 0, opacity: 0.15, pointerEvents: 'none' }}>
            <svg width="100" height="40" viewBox="0 0 100 40">
              <path d="M0 35 Q15 25, 30 30 T60 15 T90 5 L100 0 L100 40 L0 40 Z" fill="var(--color-receivable)" />
            </svg>
          </div>
        </div>

        <div style={{ ...CARD_STYLE, borderLeft: '4px solid var(--color-payment)', position: 'relative', overflow: 'hidden' }}>
          <div>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Total Payments
            </span>
            <h2 className="text-red" style={{ fontSize: '1.75rem', fontWeight: 800, margin: '0.5rem 0 0.25rem' }}>
              {formatCurrency(stats.total_payments)}
            </h2>
          </div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Total Outflow Recorded</span>
          <div style={{ position: 'absolute', right: 0, bottom: 0, opacity: 0.15, pointerEvents: 'none' }}>
            <svg width="100" height="40" viewBox="0 0 100 40">
              <path d="M0 35 Q15 38, 30 25 T60 30 T90 10 L100 5 L100 40 L0 40 Z" fill="var(--color-payment)" />
            </svg>
          </div>
        </div>
      </div>

      <div className="view-header">
        <h2>Active Construction Projects</h2>
        <p className="subtitle">Real-time status and financial health across all sites</p>
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="loading-spinner" />
          Loading projects...
        </div>
      ) : (
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card" style={{ position: 'relative' }}>
              <div
                style={{ position: 'absolute', top: '1rem', right: '1rem', display: 'flex', gap: '0.4rem', zIndex: 2 }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  title="Edit project"
                  style={{
                    padding: '0.3rem 0.5rem',
                    borderRadius: '6px',
                    border: 'var(--flat-border)',
                    background: 'var(--bg-surface)',
                    cursor: 'pointer',
                    color: 'var(--text-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                  onClick={() => setEditingProject(project)}
                >
                  <IconEdit />
                </button>
                <button
                  title="Delete project"
                  style={{
                    padding: '0.3rem 0.5rem',
                    borderRadius: '6px',
                    border: '1px solid var(--color-payment-pastel)',
                    background: 'var(--color-payment-pastel)',
                    cursor: 'pointer',
                    color: 'var(--color-payment)',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                  onClick={() => setDeleteTargetId(project.id)}
                >
                  <IconTrash />
                </button>
              </div>

              <div onClick={() => navigate(`/project/${project.id}`)} style={{ cursor: 'pointer' }}>
                <div className="project-card-header" style={{ paddingRight: '5rem' }}>
                  <div className="project-card-title">
                    <h3>{project.name}</h3>
                    <div className="project-card-location">
                      <IconLocation />
                      {project.location}
                    </div>
                  </div>
                  <span className="badge-type">{project.type}</span>
                </div>

                <div className="project-card-stages">
                  <div className="stages-info">
                    <span className="stages-label">Construction Stage</span>
                    <span className="stages-current-name">{CONSTRUCTION_STAGES[project.current_stage]}</span>
                  </div>
                  <div className="mini-stepper">
                    {CONSTRUCTION_STAGES.map((_, idx) => {
                      let cls = 'mini-step-bar';
                      if (idx < project.current_stage) cls += ' completed';
                      else if (idx === project.current_stage) cls += ' active';
                      return <div key={idx} className={cls} />;
                    })}
                  </div>
                </div>

                <div className="project-card-financials">
                  <div className="financial-stat">
                    <span className="financial-stat-label">Receivables</span>
                    <span className="financial-stat-val text-green">{formatCurrency(project.total_receivables || 0)}</span>
                  </div>
                  <div className="financial-stat">
                    <span className="financial-stat-label">Payments</span>
                    <span className="financial-stat-val text-red">{formatCurrency(project.total_payments || 0)}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {projects.length === 0 && (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
              No active projects yet. Click <strong>"New Project"</strong> to get started!
            </div>
          )}
        </div>
      )}

      <ProjectFormModal
        isOpen={isCreateOpen || Boolean(editingProject)}
        project={editingProject}
        onClose={() => {
          setIsCreateOpen(false);
          setEditingProject(null);
        }}
        onSave={handleSaveProject}
      />

      <ConfirmModal
        isOpen={Boolean(deleteTargetId)}
        title="Delete Project"
        message="Delete this project and all its transactions? This cannot be undone."
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTargetId(null)}
      />
    </div>
  );
}
