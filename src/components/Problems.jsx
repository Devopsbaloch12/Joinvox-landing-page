import { PROBLEMS, INDUSTRIES, SPEED_STAT } from '../content.js'

export default function Problems() {
  return (
    <section className="band" id="how-it-helps">
      <div className="wrap">
        <div className="section-head">
          <h2>Sound familiar?</h2>
          <p className="lead">Every business loses time and money in the same three places. That's exactly where Vox agents work.</p>
        </div>
        <div className="problems">
          {PROBLEMS.map((p) => (
            <article key={p.title} className="problem">
              <div className="notif" aria-hidden="true">
                <small>{p.visual.label}</small>
                <span>{p.visual.text}</span>
              </div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </article>
          ))}
        </div>

        <figure className="speed">
          <p className="speed-figure">{SPEED_STAT.figure}</p>
          <div>
            <blockquote>{SPEED_STAT.text}</blockquote>
            <figcaption>Source: {SPEED_STAT.source}. Vox replies in seconds, at any hour.</figcaption>
          </div>
        </figure>

        <div className="industries">
          <span>Built for</span>
          {INDUSTRIES.map((name) => <em key={name}>{name}</em>)}
        </div>
      </div>
    </section>
  )
}
