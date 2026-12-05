import Decor from './Decor'

export default function Intro({ data }) {
  const { first, second } = data.couple
  const w = data.wedding
  return (
    <section className="paper-section floral intro motion-scene" id="our-invitation" aria-label="Our invitation">
      <h2 className="script reveal">{data.couple.subtitle}</h2>
      <p className="intro-lead reveal">{w.salutation}</p>
      <div className="rule" aria-hidden="true"></div>
      <p className="intro-blessing reveal">{w.blessing}</p>
      <p className="invitation-note reveal">{w.inviteLine}</p>
      <div className="intro-couple reveal">
        <p className="intro-name">{first}</p>
        <p className="intro-parents">{w.groomParents}</p>
        <p className="intro-and">and</p>
        <p className="intro-name">{second}</p>
        <p className="intro-parents">{w.brideParents}</p>
      </div>
      <p className="invitation-note reveal">{w.closingLine}</p>
      <Decor index={1} />
    </section>
  )
}
