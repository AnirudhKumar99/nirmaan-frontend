import GooglyEye, { Hand } from './GooglyEye';

/** Yellow blob character ("Blinky") */
export function BlinkyShape({ isPasswordFocused = false }) {
  return (
    <g>
      <path d="M10,90 C-10,40 10,0 30,0 C50,0 55,20 50,90 Z" fill="#F5DF4D" />
      <circle cx="20" cy="50" r="4" fill="#FFF9C4" />
      <circle cx="40" cy="50" r="4" fill="#FFF9C4" />
      <circle cx="30" cy="65" r="4" fill="#FFF9C4" />
      <circle cx="20" cy="80" r="4" fill="#FFF9C4" />
      <circle cx="40" cy="80" r="4" fill="#FFF9C4" />

      {isPasswordFocused ? (
        <g>
          <path d="M31,20 Q34,23 37,20" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" />
          <path d="M43,20 Q46,23 49,20" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" />
          <path d="M10,40 C10,10 25,5 34,20" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" />
          <Hand x={34} y={20} color="#000" scale={0.7} isLeft={true} />
          <path d="M70,40 C70,10 55,5 46,20" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" />
          <Hand x={46} y={20} color="#000" scale={0.7} isLeft={false} />
        </g>
      ) : (
        <g>
          <GooglyEye cx={34} cy={20} scleraR={4} pupilR={2} />
          <GooglyEye cx={46} cy={20} scleraR={4} pupilR={2} />
        </g>
      )}
      <path d="M38,32 Q40,36 42,32" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

export default function Blinky({ style }) {
  return (
    <svg viewBox="-6 -4 64 98" style={{ width: '100%', height: 'auto', display: 'block', ...style }}>
      <BlinkyShape />
    </svg>
  );
}
