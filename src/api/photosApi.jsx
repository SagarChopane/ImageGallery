export async function fetchPhotos() {
  const resp = await fetch("https://dummyjson.com/products?limit=30");
  const data = await resp.json();
  return data.products.map((item) => ({
    id: item.id,
    title: item.title,
    url: item.images[0],
    thumbnailUrl: item.images[0],
    tags: item.description.split(" ").slice(0, 3),
  }));
}
