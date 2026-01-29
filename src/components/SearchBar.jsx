function SearchBar({ query, setQuery, onSearch, inputRef }) {
  return (
    <div className="mt-6 bg-slate-900/70 rounded-2xl p-4 border border-slate-700 mb-10">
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
  );
}

export default SearchBar;
