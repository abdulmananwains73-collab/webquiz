const plants = [
  { name: 'Snake plant', note: 'Survives low light and forgotten waterings.', price: 'Rs 1,800', tag: 'Easiest' },
  { name: 'Money plant', note: 'Trails from a shelf. Grows in water or soil.', price: 'Rs 900' },
  { name: 'Peace lily', note: 'White blooms in shade. Water when leaves droop.', price: 'Rs 2,400' },
]

export default function Featured() {
  return (
    <section className="section wrap">
      <h2>This month</h2>
      {plants.map((p) => (
        <div className="plant-row" key={p.name}>
          <h3>{p.name}{p.tag && <span className="tag">{p.tag}</span>}</h3>
          <span className="price">{p.price}</span>
          <p>{p.note}</p>
        </div>
      ))}
    </section>
  )
}
