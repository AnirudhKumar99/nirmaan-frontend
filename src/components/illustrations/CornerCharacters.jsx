import Blinky from './Blinky';
import Clyde from './Clyde';
import Inky from './Inky';
import Pinky from './Pinky';

const CORNER_WRAPPER_STYLE = {
  position: 'fixed',
  inset: 0,
  overflow: 'hidden',
  pointerEvents: 'none',
  zIndex: 40,
};

const CHARACTER_STYLE = {
  position: 'absolute',
  pointerEvents: 'none',
  filter: 'drop-shadow(0 6px 14px rgba(30, 42, 42, 0.14))',
};

export default function CornerCharacters() {
  return (
    <div aria-hidden="true" style={CORNER_WRAPPER_STYLE}>
      {/* Top-Left: Pinky hanging diagonally from the top-left corner */}
      <div
        style={{
          ...CHARACTER_STYLE,
          top: '-36px',
          left: '-8px',
          width: '56px',
          transform: 'rotate(142deg)',
        }}
      >
        <Pinky />
      </div>

      {/* Top-Right: Inky peeking down from the top-right corner */}
      <div
        style={{
          ...CHARACTER_STYLE,
          top: '-34px',
          right: '-6px',
          width: '48px',
          transform: 'rotate(-140deg)',
        }}
      >
        <Inky />
      </div>

      {/* Bottom-Left: Clyde poking out from the bottom-left corner */}
      <div
        style={{
          ...CHARACTER_STYLE,
          bottom: '-14px',
          left: '-18px',
          width: '96px',
          transform: 'rotate(30deg)',
        }}
      >
        <Clyde />
      </div>

      {/* Bottom-Right: Blinky poking out from the bottom-right corner */}
      <div
        style={{
          ...CHARACTER_STYLE,
          bottom: '-28px',
          right: '-10px',
          width: '72px',
          transform: 'rotate(-34deg)',
        }}
      >
        <Blinky />
      </div>
    </div>
  );
}
