import Blinky from './Blinky';
import Clyde from './Clyde';
import Inky from './Inky';
import Pinky from './Pinky';

const CORNER_BASE_STYLE = {
  position: 'fixed',
  zIndex: 40,
  pointerEvents: 'none',
  filter: 'drop-shadow(0 6px 14px rgba(30, 42, 42, 0.12))',
};

export default function CornerCharacters() {
  return (
    <div aria-hidden="true">
      {/* Top-Left: Pinky (Purple tall) */}
      <div style={{ ...CORNER_BASE_STYLE, top: '12px', left: '12px', width: '48px' }}>
        <Pinky />
      </div>

      {/* Top-Right: Inky (Light-blue rectangle) */}
      <div style={{ ...CORNER_BASE_STYLE, top: '12px', right: '12px', width: '40px' }}>
        <Inky />
      </div>

      {/* Bottom-Left: Clyde (Orange dome) */}
      <div style={{ ...CORNER_BASE_STYLE, bottom: '8px', left: '12px', width: '78px' }}>
        <Clyde />
      </div>

      {/* Bottom-Right: Blinky (Yellow blob) */}
      <div style={{ ...CORNER_BASE_STYLE, bottom: '8px', right: '12px', width: '58px' }}>
        <Blinky />
      </div>
    </div>
  );
}
