function Categories({
  categories,
  activeCategory,
  setActiveCategory,
  setQuery,
  onSearch,
}) {
  return (
    <div className="flex flex-wrap gap-3 mb-10">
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
  );
}

export default Categories;
