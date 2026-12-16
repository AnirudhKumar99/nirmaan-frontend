import { useState } from 'react';
import { formatCurrency, parseOwnerContact } from '../../utils/formatters';
import {
  IconActivity,
  IconCalendar,
  IconLocation,
  IconMail,
  IconPhone,
  IconRupee,
} from '../icons/Icons';
import ProjectAttachments from './ProjectAttachments';
import StageStepper from './StageStepper';

export default function ProjectHero({
  project,
  sumReceivables,
  attachments,
  onAttachmentUploaded,
  onRequestDeleteAttachment,
  onUpdateStage,
}) {
  const [isDescExpanded, setIsDescExpanded] = useState(false);
  const { phone, email } = parseOwnerContact(project.owner_contact);
  const initials = project.owner_name
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="project-hero">
      <div className="hero-main-details">
        <div className="hero-title-area">
          <h2>{project.name}</h2>
          <span className="badge-type">{project.type}</span>
        </div>

        {project.description && (
          <p
            title={project.description}
            onClick={() => setIsDescExpanded((prev) => !prev)}
            style={{
              color: 'var(--text-secondary)',
              fontSize: '0.9rem',
              marginTop: '-0.5rem',
              marginBottom: '0.5rem',
              cursor: 'pointer',
            }}
          >
            {isDescExpanded || project.description.length <= 60
              ? project.description
              : `${project.description.substring(0, 60)}...`}
          </p>
        )}

        <div className="hero-meta-grid">
          <div className="hero-meta-item">
            <div className="meta-icon-wrapper"><IconLocation /></div>
            <div className="meta-info-content">
              <span className="meta-info-label">Location</span>
              <span className="meta-info-value">{project.location}</span>
            </div>
          </div>

          <div className="hero-meta-item">
            <div className="meta-icon-wrapper"><IconCalendar /></div>
            <div className="meta-info-content">
              <span className="meta-info-label">Contract Value</span>
              <span className="meta-info-value">{formatCurrency(project.initial_budget)}</span>
            </div>
          </div>

          <div className="hero-meta-item">
            <div className="meta-icon-wrapper"><IconActivity /></div>
            <div className="meta-info-content">
              <span className="meta-info-label">Active Phase</span>
              <span className="meta-info-value" style={{ color: 'var(--accent-primary)', fontWeight: 700 }}>
                Stage {project.current_stage + 1} of 6
              </span>
            </div>
          </div>

          <div className="hero-meta-item">
            <div className="meta-icon-wrapper"><IconRupee /></div>
            <div className="meta-info-content">
              <span className="meta-info-label">Actual Contract Value</span>
              <span className="meta-info-value">
                {formatCurrency(Math.max(project.initial_budget, sumReceivables))}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-owner-details">
        <span className="owner-header-title">Client Profile</span>
        <div className="owner-profile">
          <div className="owner-avatar">{initials}</div>
          <div>
            <div className="owner-name">{project.owner_name}</div>
            <div className="owner-company">Primary Stakeholder</div>
          </div>
        </div>
        <div className="owner-contacts">
          {phone && (
            <div className="contact-row">
              <IconPhone size={16} />
              <span>{phone}</span>
            </div>
          )}
          {email && (
            <div className="contact-row">
              <IconMail />
              <span>{email}</span>
            </div>
          )}
        </div>
      </div>

      <ProjectAttachments
        projectId={project.id}
        attachments={attachments}
        onUploaded={onAttachmentUploaded}
        onRequestDelete={onRequestDeleteAttachment}
      />

      <StageStepper currentStage={project.current_stage} onUpdateStage={onUpdateStage} />
    </div>
  );
}
