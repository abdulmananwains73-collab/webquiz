import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [done, setDone] = useState(false)
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const onSubmit = (e) => { e.preventDefault(); setDone(true) }

  return (
    <div className="wrap">
      <div className="page">
        <h1>Log in</h1>
        <p>New here? <Link to="/register"><u>Create an account</u></Link></p>
        {done ? (
          <p className="note">Welcome back, {form.email}.</p>
        ) : (
          <form className="form" onSubmit={onSubmit}>
            <label>Email<input name="email" type="email" value={form.email} onChange={change} required /></label>
            <label>Password<input name="password" type="password" value={form.password} onChange={change} required /></label>
            <button className="btn" type="submit">Log in</button>
          </form>
        )}
      </div>
    </div>
  )
}
