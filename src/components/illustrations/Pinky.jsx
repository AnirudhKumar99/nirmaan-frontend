import GooglyEye, { Hand } from './GooglyEye';

/** Purple tall character ("Pinky") */
export function PinkyShape({ isPasswordFocused = false }) {
  return (
    <g>
      <path d="M0,0 L60,0 L50,150 L-10,150 Z" fill="#6A2BFA" />
      <rect x="16" y="40" width="8" height="12" fill="#C8A2C8" rx="1.5" />
      <rect x="36" y="40" width="8" height="12" fill="#C8A2C8" rx="1.5" />
      <rect x="16" y="65" width="8" height="12" fill="#C8A2C8" rx="1.5" />
      <rect x="36" y="65" width="8" height="12" fill="#C8A2C8" rx="1.5" />
      <rect x="16" y="90" width="8" height="12" fill="#C8A2C8" rx="1.5" />
      <rect x="36" y="90" width="8" height="12" fill="#C8A2C8" rx="1.5" />

      {isPasswordFocused ? (
        <g>
          <path d="M20,15 Q24,18 28,15" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" />
          <path d="M35,15 Q39,18 43,15" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" />
          <path d="M-10,30 C-20,10 10,-10 24,15" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" />
          <Hand x={24} y={15} color="#000" isLeft={true} />
          <path d="M70,30 C80,10 50,-10 39,15" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" />
          <Hand x={39} y={15} color="#000" isLeft={false} />
        </g>
      ) : (
        <g>
          <GooglyEye cx={24} cy={15} scleraR={4} pupilR={2} />
          <GooglyEye cx={39} cy={15} scleraR={4} pupilR={2} />
        </g>
      )}
      <path d="M28,25 Q31.5,28 35,25" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

export default function Pinky({ style }) {
  return (
    <svg viewBox="-14 -6 82 160" style={{ width: '100%', height: 'auto', display: 'block', ...style }}>
      <PinkyShape />
    </svg>
  );
}
