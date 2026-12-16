import { useState } from 'react';
import { CONSTRUCTION_STAGES, PROJECT_TYPES } from '../../constants/stages';
import { useAffiliates } from '../../hooks/useAffiliates';
import { formatOwnerContact, parseOwnerContact } from '../../utils/formatters';
import { IconClose } from '../icons/Icons';

const INITIAL_FORM = {
  name: '',
  location: '',
  type: 'Commercial',
  owner_name: '',
  owner_phone: '',
  owner_email: '',
  description: '',
  initial_budget: '',
  current_stage: '0',
};

function buildInitialState(project) {
  if (!project) return INITIAL_FORM;
  const { phone, email } = parseOwnerContact(project.owner_contact);
  return {
    name: project.name || '',
    location: project.location || '',
    type: project.type || 'Commercial',
    owner_name: project.owner_name || '',
    owner_phone: phone,
    owner_email: email,
    description: project.description || '',
    initial_budget: project.initial_budget ?? '',
    current_stage: String(project.current_stage ?? 0),
  };
}

function ProjectFormContent({ project, onClose, onSave }) {
  const isEdit = Boolean(project);
  const { affiliates } = useAffiliates(true);
  const owners = affiliates.filter((a) => a.type === 'Owner');
  const [formData, setFormData] = useState(() => buildInitialState(project));
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleOwnerChange = (e) => {
    const selectedName = e.target.value;
    const matchedOwner = owners.find((o) => o.name === selectedName);
    setFormData((prev) => ({
      ...prev,
      owner_name: selectedName,
      owner_phone: matchedOwner?.phone || prev.owner_phone,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !formData.name.trim() ||
      !formData.location.trim() ||
      !formData.owner_name.trim() ||
      !formData.owner_phone.trim() ||
      formData.initial_budget === ''
    ) {
      setError('Please fill out all required fields.');
      return;
    }

    setSaving(true);
    setError('');
    try {
      await onSave({
        name: formData.name.trim(),
        location: formData.location.trim(),
        type: formData.type,
        owner_name: formData.owner_name.trim(),
        owner_contact: formatOwnerContact(formData.owner_phone, formData.owner_email),
        description: formData.description.trim(),
        initial_budget: Number(formData.initial_budget),
        current_stage: Number(formData.current_stage),
      });
    } catch (err) {
      setError(err.message || 'Failed to save project.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-backdrop open" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{isEdit ? 'Edit Project' : 'Create New Project'}</h3>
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

            <div style={{ display: 'flex', gap: '1rem', width: '100%' }}>
              <div className="form-group" style={{ flex: 2 }}>
                <label htmlFor="project-name">Project Name <span style={{ color: 'red' }}>*</span></label>
                <input
                  id="project-name"
                  type="text"
                  name="name"
                  placeholder="e.g. Skyline Residency"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group" style={{ flex: 1 }}>
                <label htmlFor="project-type">Construction Type</label>
                <select id="project-type" name="type" value={formData.type} onChange={handleChange}>
                  {PROJECT_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', width: '100%' }}>
              <div className="form-group" style={{ flex: 1 }}>
                <label htmlFor="project-location">Location <span style={{ color: 'red' }}>*</span></label>
                <input
                  id="project-location"
                  type="text"
                  name="location"
                  placeholder="e.g. Banjara Hills, Hyderabad"
                  value={formData.location}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group" style={{ flex: 1 }}>
                <label htmlFor="project-owner">Owner Name <span style={{ color: 'red' }}>*</span></label>
                <input
                  id="project-owner"
                  type="text"
                  list="project-owner-options"
                  placeholder="Select or type owner name"
                  value={formData.owner_name}
                  onChange={handleOwnerChange}
                  required
                />
                <datalist id="project-owner-options">
                  {owners.map((o) => (
                    <option key={o.id} value={o.name} />
                  ))}
                </datalist>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', width: '100%' }}>
              <div className="form-group" style={{ flex: 1 }}>
                <label htmlFor="project-phone">Phone Number <span style={{ color: 'red' }}>*</span></label>
                <input
                  id="project-phone"
                  type="text"
                  name="owner_phone"
                  placeholder="e.g. +91 94401 23456"
                  value={formData.owner_phone}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group" style={{ flex: 1 }}>
                <label htmlFor="project-email">Email Address (Optional)</label>
                <input
                  id="project-email"
                  type="email"
                  name="owner_email"
                  placeholder="e.g. client@mail.com"
                  value={formData.owner_email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', width: '100%' }}>
              <div className="form-group" style={{ flex: 1 }}>
                <label htmlFor="project-budget">Est. Budget / Contract Value (&#8377;) <span style={{ color: 'red' }}>*</span></label>
                <input
                  id="project-budget"
                  type="number"
                  name="initial_budget"
                  min="0"
                  placeholder="e.g. 500000"
                  value={formData.initial_budget}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group" style={{ flex: 1 }}>
                <label htmlFor="project-stage">Current Construction Stage</label>
                <select id="project-stage" name="current_stage" value={formData.current_stage} onChange={handleChange}>
                  {CONSTRUCTION_STAGES.map((stageName, idx) => (
                    <option key={stageName} value={String(idx)}>
                      {idx + 1}. {stageName}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group-full">
              <label htmlFor="project-desc">Description (Optional)</label>
              <textarea
                id="project-desc"
                name="description"
                placeholder="Brief project description or notes"
                value={formData.description}
                onChange={handleChange}
                maxLength={1000}
                style={{
                  background: 'var(--bg-secondary)',
                  border: 'var(--flat-border)',
                  borderRadius: '8px',
                  padding: '0.6rem 0.8rem',
                  fontFamily: 'inherit',
                  fontSize: '0.85rem',
                  color: 'var(--text-main)',
                  minHeight: '80px',
                  resize: 'vertical',
                }}
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={saving}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving...' : isEdit ? 'Save Changes' : 'Create Project'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function ProjectFormModal({ isOpen, onClose, onSave, project = null }) {
  if (!isOpen) return null;
  return <ProjectFormContent key={project?.id ?? 'new'} project={project} onClose={onClose} onSave={onSave} />;
}
