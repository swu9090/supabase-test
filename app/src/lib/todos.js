import { supabase } from './supabase.js'

export async function listTodos() {
  const { data, error } = await supabase.from('todos').select().order('created_at')
  if (error) throw error
  return data
}

export async function addTodo(title, body = '') {
  const { data, error } = await supabase.from('todos').insert({ title, body }).select().single()
  if (error) throw error
  return data
}

export async function updateTodo(id, changes) {
  const { error } = await supabase.from('todos').update(changes).eq('id', id)
  if (error) throw error
}

export async function deleteTodo(id) {
  const { error } = await supabase.from('todos').delete().eq('id', id)
  if (error) throw error
}
