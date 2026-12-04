import { useState } from 'react'
import Header from '../components/Header.jsx'
import TextField from '../components/TextField.jsx'
import { getGreeting, updateGreeting, useUser } from '../lib/auth.jsx'

export default function ProfilePage() {
  const user = useUser()
  const [greeting, setGreeting] = useState(() => getGreeting(user))
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    if (saving) return

    const nextGreeting = greeting.trim()
    setSaving(true)
    setMessage('')
    try {
      await updateGreeting(nextGreeting)
      setGreeting(nextGreeting)
      setMessage(nextGreeting ? 'Greeting saved.' : 'Greeting cleared.')
    } catch {
      setMessage('Could not save your greeting. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8">
      <div className="mx-auto max-w-md">
        <Header />
        <h1 className="mb-6 text-3xl font-bold text-slate-900">Profile</h1>
        <form onSubmit={handleSubmit} className="rounded-xl bg-white p-6 shadow-sm">
          <p id="greeting-help" className="mb-4 text-sm text-slate-600">
            Your greeting appears above your todo list. Leave it blank to hide it.
          </p>
          <TextField
            label="Greeting"
            type="text"
            maxLength={120}
            placeholder="Hello!"
            value={greeting}
            disabled={saving}
            aria-describedby="greeting-help"
            onChange={(event) => {
              setGreeting(event.target.value)
              setMessage('')
            }}
          />
          <button
            disabled={saving}
            className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
          >
            {saving ? 'Saving…' : 'Save greeting'}
          </button>
          {message && <p role="status" className="mt-3 text-sm text-slate-700">{message}</p>}
        </form>
      </div>
    </main>
  )
}
