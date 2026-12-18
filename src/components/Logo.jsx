import BotFace from './BotFace.jsx'

export default function Logo() {
  return (
    <a className="logo" href="#top" aria-label="Vox home">
      <BotFace size={34} />
      <span>vox</span>
    </a>
  )
}
