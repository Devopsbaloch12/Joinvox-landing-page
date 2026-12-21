import WaitlistForm from './WaitlistForm.jsx'

export default function Waitlist() {
  return (
    <section className="section waitlist-band" id="waitlist" data-sector="Access">
      <div className="wrap waitlist-grid">
        <div className="reveal">
          <p className="hud-label"><b>07</b> // Early access</p>
          <h2>Be first to <em>suit up.</em></h2>
          <p className="section-lead">Vox is opening in small batches. Request access and tell us the first job you'd hand it.</p>
        </div>
        <div className="panel waitlist-card reveal" data-label="ACCESS REQUEST // TERMINAL">
          <p className="terminal-line">&gt; VOX EARLY ACCESS PROGRAM <span className="caret" /></p>
          <WaitlistForm idPrefix="wl" />
        </div>
      </div>
    </section>
  )
}
