import SectionHead from './SectionHead.jsx'
import { CONNECTORS } from '../content.js'

const R = 300

// Vox at the centre, example MCP servers around it, data pulsing along the links.
export default function Mcp() {
  return (
    <section className="section" id="mcp" data-sector="Network">
      <div className="wrap mcp">
        <div className="mcp-copy">
          <SectionHead
            code="03" label="Model Context Protocol" title={<>If it speaks MCP, <em>Vox can use it.</em></>}
            lead="MCP is the open standard for connecting AI agents to apps and tools. Plug in any MCP server and Vox can read, write and act in that app. Need something custom? Wrap your own API in an MCP server and Vox picks it up."
          />
        </div>
        <figure className="mcp-map reveal">
          <svg viewBox="-430 -400 860 800" aria-label={`Examples of MCP servers Vox can use: ${CONNECTORS.join(', ')}`} role="img">
            <circle r={R} className="ring faint" />
            <circle r="200" className="ring dashed" />
            {CONNECTORS.map((name, i) => {
              const a = (i / CONNECTORS.length) * Math.PI * 2 - Math.PI / 2
              const x = Math.cos(a) * R
              const y = Math.sin(a) * R
              const right = x > 1
              const left = x < -1
              return (
                <g key={name} style={{ '--i': i }} className="node">
                  <line x1={Math.cos(a) * 78} y1={Math.sin(a) * 78} x2={x} y2={y} className="wire" />
                  <line x1={Math.cos(a) * 78} y1={Math.sin(a) * 78} x2={x} y2={y} className="pulse" />
                  <circle cx={x} cy={y} r="7" />
                  <text x={x + (right ? 16 : left ? -16 : 0)} y={y + (right || left ? 6 : y < 0 ? -18 : 30)}
                    textAnchor={right ? 'start' : left ? 'end' : 'middle'}>{name.toUpperCase()}</text>
                </g>
              )
            })}
            <circle r="70" className="hub" />
            <g className="hub-bars">
              {[-24, -8, 8, 24].map((x, i) => <rect key={x} x={x - 4} y="-20" width="8" height="40" rx="4" style={{ '--b': i }} />)}
            </g>
          </svg>
          <figcaption>EXAMPLES · VOX WORKS WITH ANY MCP SERVER</figcaption>
        </figure>
      </div>
    </section>
  )
}
