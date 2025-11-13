import { useState } from 'react';

// Componente con un input y botón "Añadir"
// Recibe por props onAdd(text)

export default function AddTodo({ onAdd }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    if (onAdd) {
      onAdd(value);
    }
    setText('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Nueva tarea..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit">Añadir</button>
    </form>
  );
}
