
import './PhotoModal.css';

export default function PhotoModal({ photo, onClose }) {
  if (!photo) return null;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <img src={photo.url} alt={photo.title} style={{ width: "100%" }} />
        <h2>{photo.title}</h2>
        <p>Tags: {photo.tags.join(', ')}</p>
        <button onClick={onClose} style={{ color: 'white', background:'#333', border:'none', padding:'8px' }}>Close</button>
      </div>
    </div>
  );
}
