import GooglyEye, { Hand } from './GooglyEye';

/** Light-blue rectangle character ("Inky") */
export function InkyShape({ isPasswordFocused = false }) {
  return (
    <g>
      <rect x="0" y="0" width="40" height="110" rx="5" fill="#38B6FF" />
      <rect x="9" y="46" width="6" height="10" fill="#B3E5FC" rx="1" />
      <rect x="25" y="46" width="6" height="10" fill="#B3E5FC" rx="1" />
      <rect x="9" y="66" width="6" height="10" fill="#B3E5FC" rx="1" />
      <rect x="25" y="66" width="6" height="10" fill="#B3E5FC" rx="1" />
      <rect x="9" y="86" width="6" height="10" fill="#B3E5FC" rx="1" />
      <rect x="25" y="86" width="6" height="10" fill="#B3E5FC" rx="1" />

      {isPasswordFocused ? (
        <g>
          <path d="M10,15 Q15,19 20,15" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" />
          <path d="M25,15 Q30,19 35,15" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" />
          <path d="M5,25 C5,15 10,20 15,15" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" />
          <Hand x={15} y={15} color="#000" scale={0.7} isLeft={true} />
          <path d="M40,25 C40,15 35,20 30,15" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" />
          <Hand x={30} y={15} color="#000" scale={0.7} isLeft={false} />
        </g>
      ) : (
        <g>
          <GooglyEye cx={15} cy={15} scleraR={5} pupilR={2.5} />
          <GooglyEye cx={30} cy={15} scleraR={5} pupilR={2.5} />
        </g>
      )}
      <path d="M20,26 Q22.5,29 25,26" fill="none" stroke="#000" strokeWidth="1.5" strokeLinecap="round" />
    </g>
  );
}

export default function Inky({ style }) {
  return (
    <svg viewBox="-4 -4 48 118" style={{ width: '100%', height: 'auto', display: 'block', ...style }}>
      <InkyShape />
    </svg>
  );
}
