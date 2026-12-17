
export default function ItemDetail({ item, onBack }) {
  return (
    <div>
      <h2>{item.name}</h2>
      <p>ID: {item.id}</p>
      <p>Price: ${item.price ?? 0}</p>
      <button onClick={onBack}>Back</button>
    </div>
  );
}