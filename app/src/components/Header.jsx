import { useState } from 'react'
import { Link } from 'react-router-dom'
import { signOut, useUser } from '../lib/auth.jsx'

export default function Header() {
  const user = useUser()
  const [error, setError] = useState('')

  async function handleSignOut() {
    setError('')
    try {
      await signOut()
    } catch {
      setError('Could not sign out. Please try again.')
    }
  }

  return (
    <header className="mb-8 flex flex-wrap items-center justify-between gap-2">
      <Link to="/" className="text-lg font-bold text-indigo-600 hover:underline">My Todos</Link>
      <div className="flex items-center gap-3 text-sm">
        {error && <p role="alert" className="text-red-700">{error}</p>}
        <span className="text-slate-600">{user.email}</span>
        <Link to="/profile" className="font-medium text-indigo-600 hover:underline">Profile</Link>
        <button
          onClick={handleSignOut}
          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-slate-700 hover:bg-slate-50"
        >
          Sign out
        </button>
      </div>
    </header>
  )
}
