import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = (e) => {
    e.preventDefault()
    if (form.password.length < 6) return setError('Password must be at least 6 characters.')
    setError('')
    setDone(true)
  }

  return (
    <div className="wrap">
      <div className="page">
        <h1>Create an account</h1>
        <p>Already registered? <Link to="/login"><u>Log in</u></Link></p>
        {done ? (
          <p className="note">Account created for {form.name}.</p>
        ) : (
          <form className="form" onSubmit={onSubmit}>
            <label>Name<input name="name" value={form.name} onChange={change} required /></label>
            <label>Email<input name="email" type="email" value={form.email} onChange={change} required /></label>
            <label>Password<input name="password" type="password" value={form.password} onChange={change} required /></label>
            {error && <span className="note" role="alert">{error}</span>}
            <button className="btn" type="submit">Sign up</button>
          </form>
        )}
      </div>
    </div>
  )
}
