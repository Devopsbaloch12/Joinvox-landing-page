import BotFace from './BotFace.jsx'

// Top progress bar, plus a mini Vox that rides down a rail on the right and names the current section.
export default function ScrollRail() {
  return (
    <>
      <div className="scroll-bar" aria-hidden="true" />
      <div className="rail" aria-hidden="true">
        <div className="rail-bot"><BotFace size={34} /></div>
        <span className="rail-label">Meet Vox</span>
      </div>
    </>
  )
}
