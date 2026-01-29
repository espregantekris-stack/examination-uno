function Panels({ imagesPerPage }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
      <div className="md:col-span-2 rounded-3xl border border-slate-700 bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
        <p className="text-[10px] tracking-[0.2em] text-emerald-400 mb-3">
          CURATED SEARCH
        </p>

        <h1 className="text-3xl font-semibold mb-3">
          Find the mood. Build the board.
        </h1>

        <p className="text-sm text-slate-400 max-w-xl leading-relaxed">
          Explore premium imagery with a clean, fintech-inspired experience.
          Search by theme, vibe, or subject and curate the visuals you need.
        </p>
      </div>

      <div className="rounded-3xl border border-slate-700 bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 p-6 flex flex-col justify-between">
        <div>
          <p className="text-[10px] tracking-[0.2em] text-slate-400 mb-2">
            INSIGHT
          </p>

          <p className="text-3xl font-semibold leading-none">{imagesPerPage}</p>

          <p className="text-xs text-slate-400 mt-2">Images per search</p>
        </div>

        <div>
          <p className="text-xs text-slate-400">Unsplash</p>
          <p className="text-[10px] text-slate-500">Trusted provider</p>
        </div>
      </div>
    </div>
  );
}

export default Panels;
