// Loads every image in src/assets/images and returns it by name ("goa" -> goa.jpg)
const files = import.meta.glob("../assets/images/*.{jpg,jpeg,png,webp}", { eager: true, import: "default" });
const byName = {};
Object.entries(files).forEach(([path, url]) => {
  byName[path.split("/").pop().replace(/\.[^.]+$/, "")] = url;
});

const FALLBACK = "data:image/svg+xml;utf8," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="260"><rect width="400" height="260" fill="#cfe3e8"/><text x="200" y="135" text-anchor="middle" font-family="sans-serif" font-size="20" fill="#44606a">Image not available</text></svg>'
);

export const getImage = name => byName[name] || FALLBACK;
export const onImageError = e => { e.currentTarget.onerror = null; e.currentTarget.src = FALLBACK; };
export const formatPrice = n => "\u20B9" + Number(n).toLocaleString("en-IN");