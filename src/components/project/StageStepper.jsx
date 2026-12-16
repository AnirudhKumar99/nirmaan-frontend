import { useState } from 'react';
import { CONSTRUCTION_STAGES } from '../../constants/stages';

export default function StageStepper({ currentStage, onUpdateStage }) {
  const [updating, setUpdating] = useState(false);
  const activeProgressPct = (currentStage / (CONSTRUCTION_STAGES.length - 1)) * 100;

  const handleClick = async (index) => {
    if (updating) return;
    setUpdating(true);
    try {
      await onUpdateStage(index);
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="project-stepper-wrapper">
      <div className="detail-stepper-title">
        Construction Stages
        <span style={{ marginLeft: '0.5rem', fontSize: '0.65rem', color: 'var(--accent-primary)', fontWeight: 600 }}>
          — click a node to update stage
        </span>
      </div>
      <div className="detail-stepper">
        <div className="detail-stepper-progress-line" style={{ width: `${activeProgressPct}%` }} />
        {CONSTRUCTION_STAGES.map((stageName, index) => {
          let nodeClass = 'stepper-node';
          if (index < currentStage) nodeClass += ' completed';
          else if (index === currentStage) nodeClass += ' active';

          return (
            <div
              key={stageName}
              className={nodeClass}
              onClick={() => handleClick(index)}
              title={`Set stage to: ${stageName}`}
              style={{ cursor: updating ? 'wait' : 'pointer', userSelect: 'none' }}
            >
              <div className="stepper-node-dot">{index + 1}</div>
              <div className="stepper-node-label">{stageName}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
