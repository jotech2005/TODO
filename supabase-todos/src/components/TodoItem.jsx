// Componente que muestra un todo individual
// Recibe: { todo, onToggle, onDelete }

export default function TodoItem({ todo, onToggle, onDelete }) {
  const handleToggle = () => {
    if (onToggle) onToggle(todo.id, todo.done);
  };

  const handleDelete = () => {
    if (onDelete) onDelete(todo.id);
  };

  return (
    <li>
      <input
        type="checkbox"
        checked={todo.done}
        onChange={handleToggle}
      />
      <span
        style={{
          textDecoration: todo.done ? 'line-through' : 'none',
          marginLeft: '0.5rem',
          marginRight: '0.5rem',
        }}
      >
        {todo.text}
      </span>
      <button onClick={handleDelete}>Eliminar</button>
    </li>
  );
}
