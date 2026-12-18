import BotFace from './BotFace.jsx'
import NetworkCanvas from './NetworkCanvas.jsx'
import { CONNECTIONS, NETWORK_POINTS } from '../content.js'

export default function Network() {
  return (
    <section className="band network-band" id="connections">
      <div className="wrap network">
        <div className="network-copy">
          <h2>One brain behind every conversation.</h2>
          <p className="lead">
            Vox plugs into the places your customers talk and the tools your team already uses.
            Every message, lead and booking runs through one agent that remembers the whole story.
          </p>
          <ul className="network-points">
            {NETWORK_POINTS.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </div>

        <div className="network-art">
          <NetworkCanvas />
          <div className="network-core"><BotFace size={64} /></div>
          {CONNECTIONS.map((name, i) => {
            const angle = (i / CONNECTIONS.length) * Math.PI * 2 - Math.PI / 2
            const style = { '--x': Math.cos(angle).toFixed(3), '--y': Math.sin(angle).toFixed(3) }
            return <span key={name} className="network-label" style={style}>{name}</span>
          })}
        </div>
      </div>
    </section>
  )
}
