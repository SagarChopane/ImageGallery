export default function SortDropdown({ order, setOrder }) {
  return (
    <select
      value={order}
      onChange={e => setOrder(e.target.value)}
      style={{ marginBottom: '20px', padding: '10px' }}
    >
      <option value="asc">Title (A-Z)</option>
      <option value="desc">Title (Z-A)</option>
    </select>
  );
}
