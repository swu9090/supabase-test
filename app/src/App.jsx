import { Navigate, Routes, Route } from 'react-router-dom'
import ProfilePage from './pages/ProfilePage.jsx'
import TodosPage from './pages/TodosPage.jsx'
import SignInPage from './pages/SignInPage.jsx'
import SignUpPage from './pages/SignUpPage.jsx'
import { useUser } from './lib/auth.jsx'

export default function App() {
  const user = useUser()
  if (user === undefined) return <p role="status" className="p-8">Checking sign-in…</p>

  return (
    <Routes>
      <Route path="/" element={user ? <TodosPage key={user.id} /> : <Navigate to="/signin" replace />} />
      <Route path="/profile" element={user ? <ProfilePage key={user.id} /> : <Navigate to="/signin" replace />} />
      <Route path="/signin" element={user ? <Navigate to="/" replace /> : <SignInPage />} />
      <Route path="/signup" element={user ? <Navigate to="/" replace /> : <SignUpPage />} />
    </Routes>
  )
}
