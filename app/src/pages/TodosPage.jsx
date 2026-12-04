import { useEffect, useState } from 'react'
import { getGreeting, useUser } from '../lib/auth.jsx'
import Header from '../components/Header.jsx'
import TodoItem from '../components/TodoItem.jsx'
import { listTodos, addTodo, updateTodo, deleteTodo } from '../lib/todos.js'

export default function TodosPage() {
  const greeting = getGreeting(useUser())
  const [todos, setTodos] = useState([])
  const [newTitle, setNewTitle] = useState('')
  const [newBody, setNewBody] = useState('')

  const [loading, setLoading] = useState(true)
  const [adding, setAdding] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    listTodos()
      .then((items) => {
        if (active) setTodos(items)
      })
      .catch(() => {
        if (active) setError('Could not load your todos. Refresh the page to try again.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => { active = false }
  }, [])

  async function handleAdd(e) {
    e.preventDefault()
    const title = newTitle.trim()
    if (!title || loading || adding) return
    setAdding(true)
    setError('')
    try {
      const todo = await addTodo(title, newBody.trim())
      setTodos((items) => [...items, todo])
      setNewTitle('')
      setNewBody('')
    } catch {
      setError('Could not add that todo. Please try again.')
    } finally {
      setAdding(false)
    }
  }

  async function handleToggle(todo) {
    const done = !todo.done
    setError('')
    try {
      await updateTodo(todo.id, { done })
      setTodos((items) => items.map((item) => (item.id === todo.id ? { ...item, done } : item)))
    } catch {
      setError('Could not change that todo. Please try again.')
    }
  }

  async function handleSaveBody(id, body) {
    await updateTodo(id, { body })
    setTodos((items) => items.map((item) => (item.id === id ? { ...item, body } : item)))
  }

  async function handleDelete(todo) {
    setError('')
    try {
      await deleteTodo(todo.id)
      setTodos((items) => items.filter((item) => item.id !== todo.id))
    } catch {
      setError('Could not delete that todo. Please try again.')
    }
  }

  const left = todos.filter((t) => !t.done).length

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8">
      <div className="mx-auto max-w-md">
        <Header />

        <h1 className="mb-6 text-3xl font-bold text-slate-900">My Todos</h1>

        {greeting && <p className="mb-4 wrap-anywhere text-slate-700">{greeting}</p>}

        <form onSubmit={handleAdd} className="mb-4 grid gap-2">
          <input
            disabled={adding}
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            aria-label="Todo title"
            placeholder="What needs doing?"
            className="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2 focus:border-indigo-500 focus:outline-none"
          />
          <label className="grid gap-1 text-sm font-medium text-slate-700">
            Details (optional)
            <textarea
              disabled={adding}
              value={newBody}
              onChange={(e) => setNewBody(e.target.value)}
              rows={3}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 font-normal focus:border-indigo-500 focus:outline-none"
            />
          </label>
          <button disabled={loading || adding} className="justify-self-end rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700">
            Add
          </button>
        </form>

        {error && <p role="alert" className="mb-4 text-red-700">{error}</p>}
        {loading && <p role="status">Loading your todos…</p>}
        {!loading && todos.length === 0 && !error && (
          <p className="rounded-lg bg-white px-4 py-8 text-center text-slate-500">
            Nothing to do yet. Add your first todo above.
          </p>
        )}
        {todos.length > 0 && (
          <ul className="divide-y divide-slate-100 rounded-lg bg-white shadow-sm">
            {todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={handleToggle}
                onDelete={handleDelete}
                onSaveBody={handleSaveBody}
              />
            ))}
          </ul>
        )}

        {todos.length > 0 && (
          <p className="mt-3 text-sm text-slate-500">
            {left} {left === 1 ? 'thing' : 'things'} left to do
          </p>
        )}
      </div>
    </main>
  )
}
