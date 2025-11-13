// Importar useState, useEffect, useCallback
import { useState, useEffect, useCallback } from 'react';
// Importar funciones de todosApi.js
import { getTodos, addTodo, updateTodo, deleteTodo } from '../services/todosApi';

export function useTodos() {
  // Estados: todos, loading, error
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Cargar datos
  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getTodos();
      setTodos(data);
    } catch (err) {
      console.error(err);
      setError('Error al cargar las tareas');
    } finally {
      setLoading(false);
    }
  }, []);

  // Crear nueva tarea
  const create = useCallback(
    async (text) => {
      try {
        setError(null);
        const newTodo = await addTodo(text);
        setTodos((prev) => [newTodo, ...prev]); // arriba del todo
      } catch (err) {
        console.error(err);
        setError('Error al añadir la tarea');
      }
    },
    []
  );

  // Marcar / desmarcar
  const toggle = useCallback(
    async (id, currentDone) => {
      try {
        setError(null);
        const updated = await updateTodo(id, !currentDone);
        setTodos((prev) =>
          prev.map((t) => (t.id === id ? updated : t))
        );
      } catch (err) {
        console.error(err);
        setError('Error al actualizar la tarea');
      }
    },
    []
  );

  // Eliminar
  const remove = useCallback(async (id) => {
    try {
      setError(null);
      await deleteTodo(id);
      setTodos((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.error(err);
      setError('Error al eliminar la tarea');
    }
  }, []);

  // Cargar datos al montar
  useEffect(() => {
    load();
  }, [load]);

  // Retornar todo lo necesario
  return { todos, loading, error, create, toggle, remove };
}
