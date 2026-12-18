import { DAY } from '../content.js'

export default function DayWithVox() {
  return (
    <section className="band dark">
      <div className="wrap day">
        <div>
          <h2>A day in your business, with Vox on the team.</h2>
          <p className="lead">While you run the business, your agent handles the messages, the follow-ups and the admin around it. Around the clock.</p>
        </div>
        <ol className="timeline">
          {DAY.map((d) => (
            <li key={d.time}>
              <time>{d.time}</time>
              <p>{d.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
