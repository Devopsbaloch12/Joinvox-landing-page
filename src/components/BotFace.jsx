// Small Vox robot face, used for the logo and the chat avatar.
export default function BotFace({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect x="2" y="4" width="60" height="56" rx="24" fill="#f4f7fb" />
      <rect x="9" y="12" width="46" height="40" rx="18" fill="#0b111b" />
      <g fill="none" stroke="#5ce1ff" strokeWidth="4" strokeLinecap="round">
        <path d="M18 32 Q23 25 28 32" /><path d="M36 32 Q41 25 46 32" /><path d="M28 41 Q32 44 36 41" />
      </g>
    </svg>
  )
}
