import { useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useStats } from '../../hooks/useStats';
import { formatCurrency } from '../../utils/formatters';
import {
  IconArrowLeft,
  IconBuilding,
  IconLogout,
  IconPlus,
  IconUsers,
} from '../icons/Icons';
import LoginIllustration from '../auth/LoginIllustration';

export default function AppLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const { stats } = useStats();
  const [headerActions, setHeaderActions] = useState(null);

  const isDashboard = location.pathname === '/';
  const isAffiliates = location.pathname === '/affiliates';
  const isProjectView = location.pathname.startsWith('/project/');

  const displayName = user?.full_name || user?.username || 'Profile';

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-logo" style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>
          <div className="logo-icon">
            <IconBuilding />
          </div>
          <div className="logo-text">
            <h1>NIRMAAN</h1>
            <span>Construction Financials</span>
          </div>
        </div>

        {isProjectView && (
          <div className="global-stats-bar">
            <div className="stat-mini">
              <span className="stat-mini-label">Total Receivables</span>
              <span className="stat-mini-val text-green">{formatCurrency(stats.total_receivables)}</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-mini">
              <span className="stat-mini-label">Total Payments</span>
              <span className="stat-mini-val text-red">{formatCurrency(stats.total_payments)}</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-mini">
              <span className="stat-mini-label">Net Balance</span>
              <span className={`stat-mini-val ${stats.net_balance >= 0 ? 'text-green' : 'text-red'}`}>
                {formatCurrency(stats.net_balance)}
              </span>
            </div>
          </div>
        )}

        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          {isDashboard && (
            <>
              <button
                className="btn btn-secondary"
                onClick={() => navigate('/affiliates')}
                style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', whiteSpace: 'nowrap' }}
              >
                <IconUsers />
                Business Affiliates
              </button>
              {headerActions?.onNewProject && (
                <button className="btn btn-primary" onClick={headerActions.onNewProject}>
                  <IconPlus />
                  New Project
                </button>
              )}
            </>
          )}

          {isAffiliates && (
            <button
              className="btn btn-secondary"
              onClick={() => navigate('/')}
              style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <IconArrowLeft />
              Back to Projects
            </button>
          )}

          <div
            title={`Signed in as ${user?.username}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.35rem 0.65rem',
              borderRadius: '8px',
              background: 'var(--bg-secondary)',
              border: 'var(--flat-border)',
              fontSize: '0.8rem',
              fontWeight: 600,
              color: 'var(--text-secondary)',
            }}
          >
            <span>{displayName}</span>
          </div>

          <button
            className="btn btn-secondary"
            onClick={logout}
            title="Log out"
            style={{ padding: '0.55rem 0.75rem' }}
          >
            <IconLogout />
          </button>
        </div>
      </header>

      <main className="app-main">
        <Outlet context={{ setHeaderActions }} />
      </main>

      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          bottom: 0,
          right: '1.25rem',
          width: '148px',
          zIndex: 40,
          pointerEvents: 'none',
          filter: 'drop-shadow(0 6px 14px rgba(30, 42, 42, 0.12))',
        }}
      >
        <LoginIllustration compact />
      </div>
    </div>
  );
}
