import { useState } from 'react'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const onSubmit = (e) => { e.preventDefault(); setSent(true) }

  return (
    <div className="wrap">
      <div className="page">
        <h1>Contact us</h1>
        <p>We reply within one working day.</p>
        {sent ? (
          <p className="note">Message sent. We will be in touch soon.</p>
        ) : (
          <form className="form" onSubmit={onSubmit}>
            <label>Name<input type="text" required /></label>
            <label>Email<input type="email" required /></label>
            <label>Message<textarea rows="5" required /></label>
            <button className="btn" type="submit">Send message</button>
          </form>
        )}
      </div>
    </div>
  )
}
