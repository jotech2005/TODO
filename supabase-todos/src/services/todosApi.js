// Importar supabase
import { supabase } from './supabaseClient';

// Implementar funciones CRUD usando la API de Supabase

export async function getTodos() {
  // select * from todos order by created_at desc
  const { data, error } = await supabase
    .from('todos')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

export async function addTodo(text) {
  // insert into todos (text) values (...)
  const { data, error } = await supabase
    .from('todos')
    .insert([{ text }])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateTodo(id, done) {
  // update todos set done = ... where id = ...
  const { data, error } = await supabase
    .from('todos')
    .update({ done })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteTodo(id) {
  // delete from todos where id = ...
  const { error } = await supabase
    .from('todos')
    .delete()
    .eq('id', id);

  if (error) throw error;
}
