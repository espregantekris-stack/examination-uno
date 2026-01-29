function SearchControls({
  query,
  setQuery,
  onSearch,
  inputRef,
  categories,
  activeCategory,
  setActiveCategory,
}) {
  return (
    <div className="mt-6 bg-slate-900/70 rounded-2xl border border-slate-700 overflow-hidden mb-10">
      <div className="p-4 border-b border-slate-700">
        <p className="text-xs tracking-widest text-slate-400 mb-3">SEARCH</p>

        <div className="flex gap-3">
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by theme, vibe, or subject"
            className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-sm focus:outline-none"
          />
          <button
            onClick={() => onSearch(1)}
            className="px-6 rounded-xl bg-emerald-500 text-black font-medium hover:bg-emerald-400"
          >
            Search
          </button>
        </div>
      </div>

      <div className="p-4 flex flex-wrap gap-3 bg-slate-900/40">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setActiveCategory(cat);
              setQuery(cat.toLowerCase());
              onSearch(1);
            }}
            className={`px-4 py-1.5 rounded-full text-xs border transition
              ${
                activeCategory === cat
                  ? "bg-emerald-500 text-black border-emerald-500"
                  : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}

export default SearchControls;
