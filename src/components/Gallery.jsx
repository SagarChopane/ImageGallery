
import './Gallery.css';

export default function Gallery({ photos, onPhotoClick }) {
  return (
    <div className="gallery-grid">
      {photos.map(photo => (
        <div key={photo.id} className="photo-thumb" onClick={() => onPhotoClick(photo)}>
          <img src={photo.thumbnailUrl} alt={photo.title} />
          <div className='photo-title'>{photo.title}</div>
        </div>
      ))}
    </div>
  );
}
