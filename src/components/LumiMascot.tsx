export const LumiMascot = () => {
  return (
    <div className="relative w-48 h-48 flex items-center justify-center animate-float">
      {/* Outer magical glowing aura */}
      <div className="absolute w-36 h-36 rounded-full bg-gold-bright/20 blur-3xl" />
      
      <svg
        viewBox="0 0 200 200"
        className="w-full h-full drop-shadow-[0_0_20px_rgba(232,194,110,0.65)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Main Gold Gradient for Body */}
          <linearGradient id="bodyGrad" x1="40" y1="55" x2="160" y2="170" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E8C26E" />  {/* Gold Bright */}
            <stop offset="50%" stopColor="#D4A84B" /> {/* Royal Gold */}
            <stop offset="100%" stopColor="#A87C2E" /> {/* Deep Gold Shadow */}
          </linearGradient>
          
          {/* Light reflection gradient */}
          <linearGradient id="lightSheen" x1="100" y1="55" x2="100" y2="130" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#E8C26E" stopOpacity="0" />
          </linearGradient>

          {/* Premium Crown Gradient */}
          <linearGradient id="crownGrad" x1="70" y1="20" x2="130" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF9E6" />
            <stop offset="50%" stopColor="#E8C26E" />
            <stop offset="100%" stopColor="#D4A84B" />
          </linearGradient>

          {/* Blush Gradient */}
          <radialGradient id="blush" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FF6B8B" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FF6B8B" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Mascot Body */}
        <path
          d="M100 55 C138 55, 160 82, 160 120 C160 152, 138 172, 100 172 C62 172, 40 152, 40 120 C40 82, 62 55, 100 55 Z"
          fill="url(#bodyGrad)"
        />
        
        {/* Soft highlighting shine */}
        <path
          d="M100 57 C133 57, 153 82, 153 117 C153 120, 152 124, 151 127 C145 98, 125 73, 100 73 C75 73, 55 98, 49 127 C48 124, 47 120, 47 117 C47 82, 67 57, 100 57 Z"
          fill="url(#lightSheen)"
        />

        {/* Blush */}
        <ellipse cx="66" cy="126" rx="13" ry="7.5" fill="url(#blush)" />
        <ellipse cx="134" cy="126" rx="13" ry="7.5" fill="url(#blush)" />

        {/* Large, magical eyes (Midnight Blue background) */}
        {/* Left Eye */}
        <circle cx="75" cy="111" r="14" fill="#0A1F3D" />
        <circle cx="71" cy="106" r="5" fill="#F8F4ED" />
        <circle cx="79" cy="115" r="2.5" fill="#F8F4ED" />
        {/* Right Eye */}
        <circle cx="125" cy="111" r="14" fill="#0A1F3D" />
        <circle cx="121" cy="106" r="5" fill="#F8F4ED" />
        <circle cx="129" cy="115" r="2.5" fill="#F8F4ED" />

        {/* Smiley Mouth */}
        <path
          d="M92 125 C92 131, 108 131, 108 125"
          stroke="#0A1F3D"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Golden feet */}
        <ellipse cx="78" cy="171" rx="14" ry="8" fill="#D4A84B" />
        <ellipse cx="122" cy="171" rx="14" ry="8" fill="#D4A84B" />
        <ellipse cx="78" cy="171" rx="10" ry="5.5" fill="#E8C26E" />
        <ellipse cx="122" cy="171" rx="10" ry="5.5" fill="#E8C26E" />

        {/* Cute arms */}
        <circle cx="36" cy="122" r="9" fill="#E8C26E" />
        <circle cx="164" cy="122" r="9" fill="#E8C26E" />

        {/* Star Crown */}
        {/* Crown support band */}
        <path
          d="M74 54 C85 43, 115 43, 126 54"
          stroke="url(#crownGrad)"
          strokeWidth="4.5"
          strokeLinecap="round"
          opacity="0.85"
        />
        
        {/* Left Crown Star */}
        <path
          d="M62 46 L65 50 L70 50 L66 53 L68 58 L63 55 L58 58 L60 53 L56 50 L61 50 Z"
          fill="url(#crownGrad)"
        />
        
        {/* Right Crown Star */}
        <path
          d="M138 46 L141 50 L146 50 L142 53 L144 58 L139 55 L134 58 L136 53 L132 50 L137 50 Z"
          fill="url(#crownGrad)"
        />

        {/* Central Crown Star (Larger and highlighted) */}
        <path
          d="M100 22 L105 32 L116 32 L107 39 L110 50 L100 43 L90 50 L93 39 L84 32 L95 32 Z"
          fill="url(#crownGrad)"
        />
      </svg>
    </div>
  );
};
