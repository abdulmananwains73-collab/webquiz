import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="hero wrap">
      <h1>Green things for small rooms.</h1>
      <p>Hardy indoor plants, picked for balconies, desks and windowsills. Delivered with care instructions that fit on one card.</p>
      <Link to="/register" className="btn lime">Create an account</Link>
    </section>
  )
}
