export default function SearchFilters({ filters, onChange, onReset, categories }) {
  const set = field => e => onChange({ ...filters, [field]: e.target.value });
  return (
    <form className="filters" role="search" onSubmit={e => e.preventDefault()}>
      <div><label htmlFor="q">Search</label>
        <input id="q" type="search" value={filters.query} onChange={set("query")} placeholder="Try goa, snow or temples" autoComplete="off" /></div>
      <div><label htmlFor="cat">Category</label>
        <select id="cat" value={filters.category} onChange={set("category")}>
          <option value="all">All</option>
          {categories.map(c => <option key={c} value={c}>{c[0].toUpperCase() + c.slice(1)}</option>)}
        </select></div>
      <div><label htmlFor="max">Max price</label>
        <input id="max" type="number" min="0" step="1000" inputMode="numeric" value={filters.maxPrice} onChange={set("maxPrice")} placeholder="Any" /></div>
      <div><label htmlFor="sort">Sort by</label>
        <select id="sort" value={filters.sort} onChange={set("sort")}>
          <option value="default">Featured</option><option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option><option value="rating">Rating</option><option value="name">Name</option>
        </select></div>
      <button type="button" className="btn secondary" onClick={onReset}>Reset</button>
    </form>
  );
}