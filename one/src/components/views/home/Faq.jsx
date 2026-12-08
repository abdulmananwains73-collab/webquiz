const faqs = [
  ['How long does delivery take?', 'Two to three days within Lahore, and four to six days to other cities.'],
  ['What if my plant arrives damaged?', 'Send us a photo within 48 hours and we will replace it for free.'],
  ['Do I need a green thumb?', 'No. Every plant we sell is chosen because it forgives mistakes.'],
]

export default function Faq() {
  return (
    <section className="section wrap">
      <h2>Questions</h2>
      {faqs.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </section>
  )
}
