import Decor from './Decor'

export default function Etiquette({ data }) {
  return (
    <section className="paper-section floral etiquette motion-scene" aria-label="Guest details">
      <article className="reveal"><p className="blessing-note">{data.details.giftPreference}</p></article>
      <Decor index={5} />
    </section>
  )
}
