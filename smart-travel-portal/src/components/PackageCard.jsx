import { Link } from "react-router-dom";
import destinations from "../data/destinations.json";
import { getImage, onImageError, formatPrice } from "../utils/images";

export default function PackageCard({ pkg }) {
  const dest = destinations.find(d => d.id === pkg.destinationId);
  return (
    <li className="card">
      <img src={getImage(dest?.image)} alt={dest ? dest.name : pkg.title} loading="lazy" onError={onImageError} />
      <div className="card-body">
        <h3>{pkg.title}</h3>
        <p className="meta">{pkg.days} days &middot; {dest ? dest.name : "Multiple places"}</p>
        <p>{formatPrice(pkg.price)} <small>per person</small></p>
        <div className="actions"><Link className="btn secondary" to={`/packages/${pkg.id}`}>View package</Link></div>
      </div>
    </li>
  );
}