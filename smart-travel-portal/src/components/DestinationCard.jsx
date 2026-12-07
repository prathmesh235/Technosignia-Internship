import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import { getImage, onImageError, formatPrice } from "../utils/images";

export default function DestinationCard({ destination }) {
  const { favorites, toggleFavorite } = useFavorites();
  const fav = favorites.includes(destination.id);
  return (
    <li className="card">
      <img src={getImage(destination.image)} alt={destination.name} loading="lazy" onError={onImageError} />
      <div className="card-body">
        <h3>{destination.name}</h3>
        <p className="meta">{destination.country} &middot; Rating {destination.rating}</p>
        <p>{formatPrice(destination.price)} <small>per person</small></p>
        <div className="actions">
          <Link className="btn secondary" to={`/destinations/${destination.id}`}>View details</Link>
          <button type="button" className="fav" aria-pressed={fav}
            aria-label={`${fav ? "Remove" : "Add"} ${destination.name} ${fav ? "from" : "to"} favorites`}
            onClick={() => toggleFavorite(destination.id)}>
            {fav ? "Saved" : "Save"}
          </button>
        </div>
      </div>
    </li>
  );
}