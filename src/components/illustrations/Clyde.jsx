import GooglyEye, { Hand } from './GooglyEye';

/** Orange semi-circle character ("Clyde") */
export function ClydeShape({ isPasswordFocused = false }) {
  return (
    <g>
      <path d="M0,80 A60,60 0 0,1 110,80 Z" fill="#F88B3B" />
      <rect x="31" y="56" width="6" height="10" fill="#FFE0B2" rx="1" />
      <rect x="46" y="56" width="6" height="10" fill="#FFE0B2" rx="1" />
      <rect x="61" y="56" width="6" height="10" fill="#FFE0B2" rx="1" />
      <rect x="76" y="56" width="6" height="10" fill="#FFE0B2" rx="1" />

      {isPasswordFocused ? (
        <g>
          <path d="M60,40 Q64,43 68,40" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" />
          <path d="M75,40 Q79,43 83,40" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" />
          <path d="M40,60 C40,30 55,20 64,40" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" />
          <Hand x={64} y={40} color="#000" scale={0.8} isLeft={true} />
          <path d="M100,60 C100,30 85,20 79,40" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" />
          <Hand x={79} y={40} color="#000" scale={0.8} isLeft={false} />
        </g>
      ) : (
        <g>
          <GooglyEye cx={64} cy={40} scleraR={4} pupilR={2} />
          <GooglyEye cx={79} cy={40} scleraR={4} pupilR={2} />
        </g>
      )}
      <path d="M68,50 Q71.5,54 75,50" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

export default function Clyde({ style }) {
  return (
    <svg viewBox="-4 14 118 70" style={{ width: '100%', height: 'auto', display: 'block', ...style }}>
      <ClydeShape />
    </svg>
  );
}
