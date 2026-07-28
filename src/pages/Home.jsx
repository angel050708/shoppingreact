import { Link } from 'react-router-dom'

const principles = [
  {
    title: 'Made in small runs',
    body: 'Every style is cut in limited quantities, so nothing sits in a warehouse waiting to be discounted.',
  },
  {
    title: 'Materials you can trace',
    body: 'Organic cotton, European linen, deadstock wool. We name the mill on every product page.',
  },
  {
    title: 'Built to be repaired',
    body: 'Seams are finished so a tailor can open them. We send replacement buttons for free, forever.',
  },
]

export function Home() {
  return (
    <main className="page page--home" aria-labelledby="home-title">
      <section className="hero">
        <p className="hero__eyebrow">Autumn / Winter</p>
        <h1 className="hero__title" id="home-title">
          Clothes for the <em>long</em> wear
        </h1>
        <p className="hero__lede">
          A small wardrobe of considered pieces, cut from honest cloth and finished by people we
          know by name.
        </p>
        <Link className="button button--solid" to="/shop">
          Shop the collection
        </Link>
      </section>

      <section className="principles" aria-labelledby="principles-heading">
        <h2 className="section__title" id="principles-heading">
          How we work
        </h2>
        <div className="principles__list">
          {principles.map((principle) => (
            <article className="principle" key={principle.title}>
              <h3 className="principle__title">{principle.title}</h3>
              <p className="principle__body">{principle.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="note" aria-labelledby="note-heading">
        <h2 className="section__title" id="note-heading">
          From the studio
        </h2>
        <p className="note__body">
          We started in a two-room workshop with one sewing machine and a stubborn idea: that a
          shirt should outlast the season it was bought in. Nine years later the workshop is
          bigger, the idea has not changed.
        </p>
      </section>
    </main>
  )
}
