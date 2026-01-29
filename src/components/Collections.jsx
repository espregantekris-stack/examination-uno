function Collections({ onSelect }) {
  const items = [
    {
      title: "Calm Study",
      query: "minimal study desk",
      description: "Focus-friendly desks, books, and soft light",
      tag: "STUDY DESK MINIMAL",
    },
    {
      title: "Smart Work",
      query: "technology workspace",
      description: "Modern tech products and sleek workspaces",
      tag: "TECHNOLOGY WORKSPACE",
    },
    {
      title: "Urban Lines",
      query: "modern architecture facade",
      description: "Clean architecture with sharp geometry",
      tag: "MODERN ARCHITECTURE FACADE",
    },
    {
      title: "Green Escape",
      query: "forest landscape",
      description: "Nature scenes to reset the mood",
      tag: "FOREST LANDSCAPE",
    },
  ];

  return (
    <div className="mt-24">
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-[10px] tracking-[0.25em] text-slate-500 uppercase mb-1">
            Collections
          </p>
          <h3 className="text-lg font-semibold">Curated starting points</h3>
        </div>

        <p className="text-xs text-slate-400">Click card to search instantly</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((item) => (
          <button
            key={item.title}
            onClick={() => onSelect(item.query)}
            className="text-left rounded-2xl bg-linear-to-br from-slate-900 to-slate-800 border border-slate-700 p-5 cursor-pointer hover:bg-slate-800 transition focus:outline-none"
          >
            <h4 className="font-medium mb-1">{item.title}</h4>
            <p className="text-xs text-slate-400 mb-3">{item.description}</p>
            <span className="inline-block text-[10px] tracking-widest text-emerald-400">
              {item.tag}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default Collections;
