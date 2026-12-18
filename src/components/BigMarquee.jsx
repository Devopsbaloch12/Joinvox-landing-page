// Oversized scrolling statement before the lead form.
export default function BigMarquee({ text }) {
  return (
    <div className="big-marquee" aria-label={text}>
      <div className="big-marquee-track" aria-hidden="true">
        {Array.from({ length: 4 }, (_, i) => <span key={i}>{text}<i>✦</i></span>)}
      </div>
    </div>
  )
}
