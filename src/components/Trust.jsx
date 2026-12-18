import Marionette from './Marionette.jsx'
import { TRUST } from '../content.js'

// "You stay in control" section: the owner holds the strings, Vox does the work.
export default function Trust() {
  return (
    <section className="band strings-band" id="control">
      <div className="wrap strings">
        <div className="strings-copy">
          <h2>You pull the strings. Vox does the work.</h2>
          <p className="lead">
            Vox is powerful, but it never goes off script. You set the rules, approve the tone and decide
            what it handles. It does the heavy lifting, and hands control back to you the moment it should.
          </p>
          <div className="trust-grid">
            {TRUST.map((t) => (
              <div key={t.title}>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="strings-art">
          <span className="task t-a">Replied to 12 leads</span>
          <span className="task t-b">Booked 3 viewings</span>
          <span className="task t-c">Refund request → sent to you</span>
          <Marionette />
        </div>
      </div>
    </section>
  )
}
