import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthCard from '../components/AuthCard.jsx'
import TextField from '../components/TextField.jsx'
import { signIn } from '../lib/auth.jsx'

export default function SignInPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [pending, setPending] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setMessage('')
    setPending(true)
    try {
      await signIn(email, password)
    } catch (error) {
      switch (error.code) {
        case 'invalid_credentials':
          setMessage('The email or password is incorrect.')
          break
        case 'email_not_confirmed':
          setMessage('Check your email and confirm your address before signing in.')
          break
        default:
          setMessage('Could not sign in. Please try again.')
      }
    } finally {
      setPending(false)
    }
  }

  return (
    <AuthCard title="Sign in">
      <form onSubmit={handleSubmit}>
        <TextField label="Email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <TextField label="Password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        {message && <p role="status" className="mb-4 text-sm text-slate-700">{message}</p>}
        <button disabled={pending} className="w-full rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700">
          Sign in
        </button>
      </form>
      <p className="mt-4 text-center text-sm text-slate-600">
        New here?{' '}
        <Link to="/signup" className="font-medium text-indigo-600 hover:underline">
          Create an account
        </Link>
      </p>
    </AuthCard>
  )
}
