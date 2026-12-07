import DestinationCard from "./DestinationCard";

export default function DestinationList({ items, emptyText = "No destinations match your search. Try different words or reset the filters." }) {
  if (items.length === 0) return <p className="empty">{emptyText}</p>;
  return <ul className="grid">{items.map(d => <DestinationCard key={d.id} destination={d} />)}</ul>;
}