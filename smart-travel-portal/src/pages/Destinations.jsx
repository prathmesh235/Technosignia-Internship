import { useMemo, useState } from "react";
import destinations from "../data/destinations.json";
import SearchFilters from "../components/SearchFilters";
import DestinationList from "../components/DestinationList";

const initial = { query: "", category: "all", maxPrice: "", sort: "default" };
const categories = [...new Set(destinations.map(d => d.category))];
const sorters = {
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating,
  name: (a, b) => a.name.localeCompare(b.name)
};

export default function Destinations() {
  const [filters, setFilters] = useState(initial);
  const items = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    const max = Number(filters.maxPrice);
    const list = destinations.filter(d => {
      const hay = [d.name, d.country, d.category, ...d.tags].join(" ").toLowerCase();
      return (!q || hay.includes(q)) &&
        (filters.category === "all" || d.category === filters.category) &&
        (filters.maxPrice === "" || Number.isNaN(max) || d.price <= max);
    });
    return sorters[filters.sort] ? [...list].sort(sorters[filters.sort]) : list;
  }, [filters]);

  return (
    <>
      <h1>Destinations</h1>
      <SearchFilters filters={filters} onChange={setFilters} onReset={() => setFilters(initial)} categories={categories} />
      <p className="count" aria-live="polite">{items.length} of {destinations.length} destinations</p>
      <DestinationList items={items} />
    </>
  );
}