import  { useState, useEffect } from 'react';
import Auth from './components/Auth';
import Gallery from './components/Gallery';
import SearchBar from './components/SearchBar';
import SortDropdown from './components/SortDropdown';
import PhotoModal from './components/PhotoModal';
import { fetchPhotos } from './api/photosApi';

export default function App() {
  const [user, setUser] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [search, setSearch] = useState('');
  const [order, setOrder] = useState('asc');
  const [modalPhoto, setModalPhoto] = useState(null);

  useEffect(() => {
    fetchPhotos().then(setPhotos);
  }, []);

  if (!user) return <Auth onAuth={setUser} />;
  function handleSignOut() { setUser(null); }

  const filtered = photos.filter(photo =>
    photo.title.toLowerCase().includes(search.toLowerCase()) ||
    photo.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()))
  );
  const sorted = [...filtered].sort((a, b) =>
    order === 'asc'
      ? a.title.localeCompare(b.title)
      : b.title.localeCompare(a.title)
  );

  return (
    <div>
      <button onClick={handleSignOut} style={{margin:'10px 0', padding:'7px'}}>Sign Out</button>
      <SearchBar value={search} onChange={setSearch} />
      <SortDropdown order={order} setOrder={setOrder} />
      <Gallery photos={sorted} onPhotoClick={setModalPhoto} />
      <PhotoModal photo={modalPhoto} onClose={() => setModalPhoto(null)} />
    </div>
  );
}
