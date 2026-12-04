import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthCard from '../components/AuthCard.jsx'
import TextField from '../components/TextField.jsx'
import { signUp } from '../lib/auth.jsx'

export default function SignUpPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [pending, setPending] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setMessage('')
    setPending(true)
    try {
      const { session, user } = await signUp(email, password)
      if (!session) {
        setMessage(user?.identities?.length === 0
          ? 'An account already uses this email. Try signing in.'
          : 'Check your email to confirm your account, then sign in.')
      }
    } catch (error) {
      switch (error.code) {
        case 'user_already_exists':
        case 'email_exists':
          setMessage('An account already uses this email. Try signing in.')
          break
        case 'weak_password':
          setMessage('Choose a stronger password with at least 6 characters.')
          break
        case 'over_email_send_rate_limit':
          setMessage('Too many confirmation emails were sent. Wait a little and try again.')
          break
        default:
          setMessage('Could not create your account. Please try again.')
      }
    } finally {
      setPending(false)
    }
  }

  return (
    <AuthCard title="Create an account">
      <form onSubmit={handleSubmit}>
        <TextField label="Email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <TextField
          label="Password (at least 6 characters)"
          type="password"
          required
          minLength={6}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {message && <p role="status" className="mb-4 text-sm text-slate-700">{message}</p>}
        <button disabled={pending} className="w-full rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700">
          Create account
        </button>
      </form>
      <p className="mt-4 text-center text-sm text-slate-600">
        Already have an account?{' '}
        <Link to="/signin" className="font-medium text-indigo-600 hover:underline">
          Sign in
        </Link>
      </p>
    </AuthCard>
  )
}
