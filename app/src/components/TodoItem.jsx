import { useState } from 'react'

export default function TodoItem({ todo, onToggle, onDelete, onSaveBody }) {
  const [draft, setDraft] = useState(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function saveDetails(event) {
    event.preventDefault()
    if (saving || draft === null) return

    setSaving(true)
    setError('')
    try {
      await onSaveBody(todo.id, draft.trim())
      setDraft(null)
    } catch {
      setError('Could not save the details. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <li className="px-4 py-3">
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={todo.done}
          onChange={() => onToggle(todo)}
          aria-label={todo.title}
          className="mt-0.5 size-5 shrink-0 accent-indigo-600"
        />
        <div className="min-w-0 flex-1">
          <p className={`wrap-anywhere ${todo.done ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
            {todo.title}
          </p>
          {todo.body && <p className="mt-1 text-sm whitespace-pre-wrap wrap-anywhere text-slate-600">{todo.body}</p>}
        </div>
        <button
          onClick={() => onDelete(todo)}
          disabled={saving}
          className="text-sm text-slate-400 hover:text-red-600"
          aria-label={`Delete ${todo.title}`}
        >
          Delete
        </button>
      </div>

      {draft === null ? (
        <button
          onClick={() => setDraft(todo.body ?? '')}
          className="mt-1 ml-8 text-sm font-medium text-indigo-600 hover:underline"
        >
          {todo.body ? 'Edit details' : 'Add details'}
        </button>
      ) : (
        <form onSubmit={saveDetails} className="mt-2 ml-8">
          <label className="grid gap-1 text-sm font-medium text-slate-700">
            Details
            <textarea
              disabled={saving}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              rows={3}
              className="rounded-lg border border-slate-300 px-3 py-2 font-normal focus:border-indigo-500 focus:outline-none"
            />
          </label>
          {error && <p role="alert" className="mt-2 text-sm text-red-700">{error}</p>}
          <div className="mt-2 flex items-center gap-3 text-sm">
            <button disabled={saving} className="rounded-lg bg-indigo-600 px-3 py-1.5 text-white hover:bg-indigo-700">
              {saving ? 'Saving…' : 'Save details'}
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => {
                setDraft(null)
                setError('')
              }}
              className="text-slate-600 hover:underline"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </li>
  )
}
