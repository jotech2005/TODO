// Componente que recibe lista de todos y callbacks
// Recorre y renderiza TodoItem

import TodoItem from './TodoItem';

export default function TodoList({ items, onToggle, onDelete }) {
  if (!items || items.length === 0) {
    return <p>No hay tareas todavía.</p>;
  }

  return (
    <ul>
      {items.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
