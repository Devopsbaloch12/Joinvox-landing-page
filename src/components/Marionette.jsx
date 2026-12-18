// You hold the control bar, Vox does the work: an original marionette illustration.
const STRING = { stroke: '#cfeaf6', strokeWidth: 1.6, opacity: 0.75 }

export default function Marionette() {
  return (
    <svg className="marionette" viewBox="0 0 520 600" role="img" aria-label="A business owner's hand holds the control bar of a marionette. The puppet is Vox, the robot, holding a phone and an email.">
      <defs>
        <linearGradient id="mr-shell" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#c6cfdb" />
        </linearGradient>
        <linearGradient id="mr-visor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d2738" />
          <stop offset="1" stopColor="#05080e" />
        </linearGradient>
        <linearGradient id="mr-sleeve" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#24365a" />
          <stop offset="1" stopColor="#141f36" />
        </linearGradient>
        <radialGradient id="mr-spot" cx="0.5" cy="0" r="1">
          <stop offset="0" stopColor="#5ce1ff" stopOpacity=".28" />
          <stop offset="1" stopColor="#5ce1ff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <path d="M160 0 H360 L470 600 H50 Z" fill="url(#mr-spot)" />
      <ellipse cx="260" cy="566" rx="130" ry="12" fill="#000" opacity=".45" />

      <g className="mr-sway">
        {/* strings */}
        <line x1="116" y1="112" x2="150" y2="330" {...STRING} />
        <line x1="404" y1="112" x2="372" y2="330" {...STRING} />
        <line x1="260" y1="160" x2="260" y2="208" {...STRING} />
        <line x1="180" y1="112" x2="232" y2="466" {...STRING} />
        <line x1="340" y1="112" x2="290" y2="466" {...STRING} />

        {/* control bar */}
        <rect x="110" y="96" width="300" height="18" rx="9" fill="#1b2433" />
        <rect x="116" y="98" width="288" height="4" rx="2" fill="#3a4a62" />
        <rect x="251" y="40" width="18" height="122" rx="9" fill="#1b2433" />
        <circle cx="116" cy="105" r="7" fill="#5ce1ff" />
        <circle cx="404" cy="105" r="7" fill="#5ce1ff" />
        <circle cx="260" cy="156" r="7" fill="#5ce1ff" />

        {/* your hand, in a suit sleeve */}
        <rect x="222" y="-30" width="76" height="86" rx="30" fill="url(#mr-sleeve)" />
        <rect x="226" y="44" width="68" height="14" rx="6" fill="#eef3f8" />
        <ellipse cx="260" cy="80" rx="40" ry="28" fill="#e6b08c" />
        <ellipse cx="248" cy="72" rx="20" ry="9" fill="#f2c7a7" />
        {[224, 244, 264, 284].map((x) => (
          <rect key={x} x={x} y="94" width="20" height="28" rx="10" fill="#e6b08c" stroke="#c48a66" strokeWidth="1.5" />
        ))}
        <ellipse cx="302" cy="88" rx="11" ry="18" transform="rotate(-25 302 88)" fill="#dca27d" />

        {/* Vox, the marionette */}
        <g className="mr-bob">
          <line x1="240" y1="420" x2="228" y2="500" stroke="url(#mr-shell)" strokeWidth="26" strokeLinecap="round" />
          <line x1="280" y1="420" x2="294" y2="500" stroke="url(#mr-shell)" strokeWidth="26" strokeLinecap="round" />
          <ellipse cx="222" cy="514" rx="24" ry="11" fill="#dfe5ec" />
          <ellipse cx="300" cy="514" rx="24" ry="11" fill="#dfe5ec" />

          <line x1="224" y1="346" x2="156" y2="334" stroke="url(#mr-shell)" strokeWidth="24" strokeLinecap="round" />
          <line x1="296" y1="346" x2="366" y2="334" stroke="url(#mr-shell)" strokeWidth="24" strokeLinecap="round" />

          <rect x="212" y="326" width="96" height="108" rx="40" fill="url(#mr-shell)" />
          <path d="M226 346 Q260 334 294 346" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" />
          <circle cx="260" cy="384" r="12" fill="#0b111b" />
          <circle className="vb-pulse" cx="260" cy="384" r="7" fill="none" stroke="#5ce1ff" strokeWidth="3" />
          <rect x="246" y="312" width="28" height="18" rx="7" fill="#141b26" />

          <ellipse cx="192" cy="262" rx="15" ry="27" fill="url(#mr-shell)" />
          <ellipse cx="191" cy="262" rx="7" ry="17" fill="#0b111b" stroke="#5ce1ff" strokeWidth="2" />
          <ellipse cx="328" cy="262" rx="15" ry="27" fill="url(#mr-shell)" />
          <ellipse cx="329" cy="262" rx="7" ry="17" fill="#0b111b" stroke="#5ce1ff" strokeWidth="2" />
          <rect x="196" y="204" width="128" height="114" rx="54" fill="url(#mr-shell)" />
          <rect x="210" y="220" width="100" height="84" rx="38" fill="url(#mr-visor)" />
          <g fill="none" strokeLinecap="round" className="vb-face">
            <g stroke="#5ce1ff" strokeOpacity=".3" strokeWidth="12">
              <path d="M228 264 Q239 251 250 264" /><path d="M270 264 Q281 251 292 264" /><path d="M250 282 Q260 290 270 282" />
            </g>
            <g stroke="#5ce1ff" strokeWidth="5">
              <path d="M228 264 Q239 251 250 264" /><path d="M270 264 Q281 251 292 264" /><path d="M250 282 Q260 290 270 282" />
            </g>
          </g>

          {/* phone in one hand, an email in the other */}
          <circle cx="152" cy="334" r="15" fill="url(#mr-shell)" />
          <rect x="128" y="290" width="30" height="52" rx="7" transform="rotate(-12 143 316)" fill="#0b111b" stroke="#5ce1ff" strokeWidth="2" />
          <rect x="134" y="300" width="18" height="4" rx="2" transform="rotate(-12 143 316)" fill="#5ce1ff" />
          <circle cx="370" cy="334" r="15" fill="url(#mr-shell)" />
          <rect x="360" y="300" width="50" height="34" rx="5" transform="rotate(10 385 317)" fill="#fff" stroke="#b5bfcc" strokeWidth="2" />
          <path d="M362 304 L385 320 L408 304" transform="rotate(10 385 317)" fill="none" stroke="#9aa6b5" strokeWidth="2" />
        </g>
      </g>
    </svg>
  )
}
