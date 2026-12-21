// Section heading in HUD style: a numbered code line, the title and an optional lead.
export default function SectionHead({ code, label, title, lead }) {
  return (
    <header className="section-head reveal">
      <p className="hud-label"><b>{code}</b> // {label}</p>
      <h2>{title}</h2>
      {lead && <p className="section-lead">{lead}</p>}
    </header>
  )
}
