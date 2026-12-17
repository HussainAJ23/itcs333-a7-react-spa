import { useState } from 'react';


export default function AddItemForm({ onAdded }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    if (name.trim() === '') {
      setError('Name is required');
      return; // don't send anything
    }
    const res = await fetch('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: name.trim() }),
    });
    const newItem = await res.json();
    onAdded(newItem);
    setName('');
    setError('');
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">Name</label>
      <input id="name" value={name} onChange={(e) => setName(e.target.value)} />
      <button type="submit">Add</button>
      {error && <span>{error}</span>}
    </form>
  );
}