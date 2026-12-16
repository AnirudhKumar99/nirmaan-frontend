import { BlinkyShape } from '../illustrations/Blinky';
import { ClydeShape } from '../illustrations/Clyde';
import { InkyShape } from '../illustrations/Inky';
import { PinkyShape } from '../illustrations/Pinky';

const Rubble = ({ visible }) => {
  return (
    <g style={{ opacity: visible ? 1 : 0, transition: 'all 0.5s', transform: visible ? 'translateY(0)' : 'translateY(30px)', pointerEvents: 'none' }}>
      <path d="M10,180 L30,140 L70,120 L120,135 L170,110 L230,130 L290,180 Z" fill="#D3D3D3" />
      <path d="M40,180 L60,110 L100,100 L140,115 L190,130 L250,150 L280,180 Z" fill="#A9A9A9" />

      <g transform="translate(60, 140) rotate(-25)">
        <path d="M0,40 L-5,-20 L15,-10 L20,-30 L35,0 L40,40 Z" fill="#6A2BFA" />
        <rect x="5" y="-5" width="8" height="12" fill="#C8A2C8" rx="1.5" transform="rotate(10)" />
        <rect x="20" y="5" width="8" height="12" fill="#C8A2C8" rx="1.5" transform="rotate(-5)" />
        <path d="M15,0 L20,10 L15,20" fill="none" stroke="#333" strokeWidth="2" />
      </g>

      <path d="M30,180 Q60,120 90,130 L110,180 Z" fill="#F88B3B" />
      <path d="M60,180 L55,150 L65,140" fill="none" stroke="#333" strokeWidth="2" />
      <rect x="45" y="155" width="6" height="10" fill="#FFE0B2" rx="1" transform="rotate(-15 45 155)" />
      <rect x="65" y="150" width="6" height="10" fill="#FFE0B2" rx="1" transform="rotate(-5 65 150)" />
      <rect x="85" y="155" width="6" height="10" fill="#FFE0B2" rx="1" transform="rotate(10 85 155)" />

      <path d="M100,180 L95,100 L110,85 L120,105 L135,90 L145,180 Z" fill="#38B6FF" />
      <rect x="105" y="110" width="6" height="10" fill="#B3E5FC" rx="1" />
      <rect x="125" y="115" width="6" height="10" fill="#B3E5FC" rx="1" />
      <rect x="105" y="140" width="6" height="10" fill="#B3E5FC" rx="1" />
      <rect x="125" y="145" width="6" height="10" fill="#B3E5FC" rx="1" />
      <path d="M115,95 L118,130 L110,140" fill="none" stroke="#333" strokeWidth="2" />

      <path d="M130,180 L135,115 L150,105 L160,130 L175,110 L195,180 Z" fill="#F5DF4D" />
      <circle cx="150" cy="130" r="4" fill="#FFF9C4" />
      <circle cx="170" cy="125" r="4" fill="#FFF9C4" />
      <circle cx="145" cy="155" r="4" fill="#FFF9C4" />
      <circle cx="175" cy="150" r="4" fill="#FFF9C4" />
      <circle cx="160" cy="165" r="4" fill="#FFF9C4" />
      <path d="M165,115 L160,140 L168,150" fill="none" stroke="#333" strokeWidth="2" />

      <g transform="translate(190, 130) rotate(30)">
        <path d="M0,50 L-10,-10 L10,-25 L20,0 L35,-15 L50,50 Z" fill="#6A2BFA" />
        <rect x="0" y="0" width="8" height="12" fill="#C8A2C8" rx="1.5" />
        <rect x="25" y="5" width="8" height="12" fill="#C8A2C8" rx="1.5" />
        <path d="M15,-10 L20,5 L15,15" fill="none" stroke="#333" strokeWidth="2" />
      </g>

      <g transform="translate(200, 155) rotate(-10)">
        <rect x="0" y="0" width="50" height="20" fill="#A9A9A9" />
        <line x1="50" y1="3" x2="65" y2="-5" stroke="#444" strokeWidth="2" />
        <line x1="50" y1="10" x2="60" y2="12" stroke="#444" strokeWidth="2" />
        <line x1="50" y1="16" x2="62" y2="22" stroke="#444" strokeWidth="2" />
        <path d="M10,0 L15,10 L10,20" fill="none" stroke="#333" strokeWidth="1.5" />
      </g>

      <g transform="translate(60, 165) rotate(20)">
        <rect x="0" y="0" width="35" height="15" fill="#A9A9A9" />
        <line x1="-15" y1="3" x2="0" y2="3" stroke="#444" strokeWidth="2" />
        <line x1="-10" y1="10" x2="0" y2="8" stroke="#444" strokeWidth="2" />
        <path d="M20,0 L25,8 L20,15" fill="none" stroke="#333" strokeWidth="1.5" />
      </g>

      <g transform="translate(180, 95) rotate(15)">
        <line x1="-15" y1="0" x2="15" y2="0" stroke="#555" strokeWidth="4" strokeLinecap="round" />
        <line x1="0" y1="-15" x2="0" y2="15" stroke="#555" strokeWidth="4" strokeLinecap="round" />
      </g>

      <g transform="translate(40, 80)">
        <path d="M0,0 Q-15,-5 -10,-20 Q0,-35 15,-25 Q30,-30 40,-15 Q50,0 25,5 Z" fill="#fff" stroke="#999" strokeWidth="2" strokeLinejoin="round" />
        <line x1="0" y1="20" x2="10" y2="35" stroke="#999" strokeWidth="2" strokeLinecap="round" />
        <line x1="15" y1="15" x2="25" y2="30" stroke="#999" strokeWidth="2" strokeLinecap="round" />
      </g>
      <g transform="translate(200, 70) scale(0.8)">
        <path d="M0,0 Q-15,-5 -10,-20 Q0,-35 15,-25 Q30,-30 40,-15 Q50,0 25,5 Z" fill="#fff" stroke="#999" strokeWidth="2" strokeLinejoin="round" />
        <line x1="-5" y1="20" x2="-15" y2="35" stroke="#999" strokeWidth="2" strokeLinecap="round" />
        <line x1="10" y1="15" x2="0" y2="30" stroke="#999" strokeWidth="2" strokeLinecap="round" />
      </g>
      <g transform="translate(250, 95) scale(0.6)">
        <path d="M0,0 Q-15,-5 -10,-20 Q0,-35 15,-25 Q30,-30 40,-15 Q50,0 25,5 Z" fill="#fff" stroke="#999" strokeWidth="2" strokeLinejoin="round" />
        <line x1="10" y1="15" x2="0" y2="30" stroke="#999" strokeWidth="2" strokeLinecap="round" />
      </g>
    </g>
  );
};

export default function LoginIllustration({ isPasswordFocused = false, hasError = false }) {
  return (
    <div
      className="login-illustration-container"
      style={{ position: 'relative', width: '100%', height: '100%', minHeight: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
    >
      <svg viewBox="0 0 300 200" style={{ width: '100%', maxWidth: '750px', height: 'auto', overflow: 'visible' }}>
        <defs>
          <style>
            {`
              .building {
                transition: transform 0.6s cubic-bezier(0.55, 0.085, 0.68, 0.53), opacity 0.4s ease 0.1s;
                transform-origin: center bottom;
              }
              .destroyed.b1 { transform: translate(60px, 40px) translateY(120px) !important; opacity: 0; }
              .destroyed.b2 { transform: translate(10px, 100px) translateY(120px) !important; opacity: 0; }
              .destroyed.b3 { transform: translate(100px, 70px) translateY(120px) !important; opacity: 0; }
              .destroyed.b4 { transform: translate(125px, 90px) translateY(120px) !important; opacity: 0; }
              .rubble-sign {
                transition: transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) 0.3s;
              }
            `}
          </style>
        </defs>

        <g className={`building b1 ${hasError ? 'destroyed' : ''}`} style={{ transform: 'translate(60px, 40px) rotate(-5deg)' }}>
          <PinkyShape isPasswordFocused={isPasswordFocused} />
        </g>

        <g className={`building b2 ${hasError ? 'destroyed' : ''}`} style={{ transform: 'translate(10px, 100px)' }}>
          <ClydeShape isPasswordFocused={isPasswordFocused} />
        </g>

        <g className={`building b3 ${hasError ? 'destroyed' : ''}`} style={{ transform: 'translate(100px, 70px)' }}>
          <InkyShape isPasswordFocused={isPasswordFocused} />
        </g>

        <g className={`building b4 ${hasError ? 'destroyed' : ''}`} style={{ transform: 'translate(125px, 90px)' }}>
          <BlinkyShape isPasswordFocused={isPasswordFocused} />
        </g>

        <Rubble visible={hasError} />

        <g className="rubble-sign" style={{ transform: hasError ? 'translate(60px, 120px)' : 'translate(60px, 200px)', opacity: hasError ? 1 : 0 }}>
          <rect x="85" y="40" width="10" height="40" fill="#654321" />
          <rect x="0" y="0" width="180" height="40" rx="5" fill="#8B4513" />
          <text x="90" y="25" fill="#fff" fontSize="13" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">
            Wrong Password!
          </text>
        </g>

        <g>
          <rect x="-50" y="180" width="400" height="20" fill="#2c3e50" />
          <line x1="-50" y1="190" x2="350" y2="190" stroke="#ecf0f1" strokeWidth="2" strokeDasharray="15 10" />
          <g style={{ opacity: hasError ? 1 : 0, transition: 'opacity 0.2s 0.2s' }}>
            <path d="M60,180 L75,190 L65,200 M110,180 L100,190 L120,200" fill="none" stroke="#1a252f" strokeWidth="3" />
            <path d="M80,180 L95,195 L80,200 L95,200 L110,190 L90,180 Z" fill="#1a252f" />
            <path d="M180,180 L195,190 L185,200 M240,180 L230,190 L250,200" fill="none" stroke="#1a252f" strokeWidth="3" />
            <path d="M200,180 L215,195 L200,200 L215,200 L230,190 L210,180 Z" fill="#1a252f" />
          </g>
        </g>
      </svg>
    </div>
  );
}
