// Vox mascot: a friendly white robot with a dark visor and glowing eyes, working at a desk.
// Pure SVG so it stays sharp at any size and needs no image files.
export default function VoxBot() {
  return (
    <svg className="voxbot" viewBox="0 0 440 440" role="img" aria-label="Vox, a friendly robot assistant, waving from its desk">
      <defs>
        <linearGradient id="vb-shell" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#c9d2de" />
        </linearGradient>
        <linearGradient id="vb-visor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d2738" />
          <stop offset="1" stopColor="#05080e" />
        </linearGradient>
        <linearGradient id="vb-desk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a3527" />
          <stop offset="1" stopColor="#1e1510" />
        </linearGradient>
        <linearGradient id="vb-laptop" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3b4350" />
          <stop offset="1" stopColor="#1b2029" />
        </linearGradient>
        <radialGradient id="vb-halo">
          <stop offset="0" stopColor="#5ce1ff" stopOpacity=".35" />
          <stop offset="1" stopColor="#5ce1ff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* glow behind the robot */}
      <circle cx="225" cy="190" r="190" fill="url(#vb-halo)" />

      <g className="vb-float">
        {/* body */}
        <rect x="150" y="268" width="150" height="130" rx="58" fill="url(#vb-shell)" />
        <path d="M168 300 Q225 280 282 300" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" opacity=".8" />
        <rect x="200" y="252" width="50" height="26" rx="10" fill="#141b26" />
        <circle cx="225" cy="330" r="17" fill="#0b111b" />
        <circle className="vb-pulse" cx="225" cy="330" r="10" fill="none" stroke="#5ce1ff" strokeWidth="4" />

        {/* waving arm */}
        <g className="vb-wave">
          <path d="M282 300 L388 214" stroke="url(#vb-shell)" strokeWidth="44" strokeLinecap="round" />
          <circle cx="394" cy="200" r="26" fill="url(#vb-shell)" stroke="#b5bfcc" strokeWidth="2" />
        </g>

        {/* head: turns toward the cursor */}
        <g className="vb-head">
          <ellipse cx="96" cy="150" rx="26" ry="46" fill="url(#vb-shell)" />
          <ellipse cx="94" cy="150" rx="13" ry="30" fill="#0b111b" stroke="#5ce1ff" strokeWidth="3" />
          <ellipse cx="354" cy="150" rx="26" ry="46" fill="url(#vb-shell)" />
          <ellipse cx="356" cy="150" rx="13" ry="30" fill="#0b111b" stroke="#5ce1ff" strokeWidth="3" />

          <rect x="96" y="40" width="258" height="212" rx="100" fill="url(#vb-shell)" />
          <path d="M140 64 Q190 44 250 46" stroke="#fff" strokeWidth="8" strokeLinecap="round" fill="none" />
          <rect x="122" y="66" width="206" height="162" rx="76" fill="url(#vb-visor)" />
          <path d="M150 92 Q185 76 230 76" stroke="#fff" strokeOpacity=".16" strokeWidth="7" strokeLinecap="round" fill="none" />

          {/* happy glowing face: wide soft stroke underneath gives the glow without filters */}
          <g className="vb-face" fill="none" strokeLinecap="round">
            <g stroke="#5ce1ff" strokeOpacity=".28" strokeWidth="20">
              <path d="M162 156 Q182 132 202 156" /><path d="M248 156 Q268 132 288 156" /><path d="M207 184 Q225 198 243 184" />
            </g>
            <g stroke="#5ce1ff" strokeWidth="9">
              <path d="M162 156 Q182 132 202 156" /><path d="M248 156 Q268 132 288 156" /><path d="M207 184 Q225 198 243 184" />
            </g>
            <g stroke="#e6fbff" strokeWidth="3">
              <path d="M162 156 Q182 132 202 156" /><path d="M248 156 Q268 132 288 156" /><path d="M207 184 Q225 198 243 184" />
            </g>
          </g>
        </g>

        {/* resting arm on the desk */}
        <rect x="118" y="334" width="120" height="46" rx="23" fill="url(#vb-shell)" />
        <path d="M134 344 H210" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* desk */}
      <rect x="0" y="374" width="440" height="66" rx="6" fill="url(#vb-desk)" />
      <rect x="0" y="374" width="440" height="5" fill="#6b4d39" />
      <ellipse cx="225" cy="380" rx="120" ry="6" fill="#000" opacity=".35" />

      {/* laptop, seen from behind, with screen glow */}
      <path d="M8 268 L102 290 L96 380 L2 380 Z" fill="url(#vb-laptop)" />
      <path d="M102 290 L96 380" stroke="#5ce1ff" strokeWidth="3" opacity=".8" />
      <rect x="0" y="376" width="132" height="8" rx="3" fill="#2a303a" />

      {/* mug with glowing rim */}
      <rect x="362" y="320" width="52" height="60" rx="10" fill="#151b24" />
      <ellipse cx="388" cy="321" rx="26" ry="6" fill="#0b0f15" stroke="#5ce1ff" strokeWidth="3" />
    </svg>
  )
}
