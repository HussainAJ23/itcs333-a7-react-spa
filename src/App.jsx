import { useEffect, useState } from 'react';
import ItemList from './components/ItemList.jsx';
import ItemDetail from './components/ItemDetail.jsx';
import AddItemForm from './components/AddItemForm.jsx';

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);

  
  useEffect(() => {
    fetch('/api/items')
      .then((res) => {
        if (!res.ok) throw new Error('Request failed');
        return res.json();
      })
      .then((data) => setItems(data))
      .catch(() => setError('Error: could not load items.'))
      .finally(() => setLoading(false));
  }, []);

  
  function handleAdded(newItem) {
    setItems([...items, newItem]);
  }

  if (loading) return <p role="status">Loading...</p>;
  if (error) return <p role="alert">{error}</p>;

  return (
    <div>
      <h1>Items</h1>
      {selected ? (
        <ItemDetail item={selected} onBack={() => setSelected(null)} />
      ) : (
        <ItemList items={items} onSelect={setSelected} />
      )}
      <AddItemForm onAdded={handleAdded} />
    </div>
  );
}