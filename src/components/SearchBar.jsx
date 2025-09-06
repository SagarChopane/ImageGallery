export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      className="search-bar"
      placeholder="Search by title or tag..."
      value={value}
      onChange={e => onChange(e.target.value)}
      style={{ marginBottom: '20px', width: '100%', padding: '10px' }}
    />
  );
}
