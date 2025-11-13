// Importar AddTodo, TodoList y useTodos
import AddTodo from '../components/AddTodo';
import TodoList from '../components/TodoList';
import { useTodos } from '../hooks/useTodos';

export default function TodosPage() {
  // Usar useTodos()
  const { todos, loading, error, create, toggle, remove } = useTodos();

  return (
    <main>
      <h1>To-Do App</h1>

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {loading && <p>Cargando tareas...</p>}

      {/* Componente AddTodo */}
      <AddTodo onAdd={create} />

      {/* Componente TodoList */}
      <TodoList items={todos} onToggle={toggle} onDelete={remove} />
    </main>
  );
}
