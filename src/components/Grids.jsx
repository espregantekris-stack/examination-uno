function Grid({ images }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {images.map((image) => (
        <div
          key={image.id}
          className="relative group rounded-2xl overflow-hidden bg-slate-900 border border-slate-800"
        >
          <div className="aspect-square w-full overflow-hidden">
            <img
              src={image.urls.small}
              alt={image.alt_description || "Unsplash image"}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>

          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-end p-4">
            <div>
              <p className="text-sm font-semibold">{image.user.name}</p>
              <p className="text-xs text-slate-300">@{image.user.username}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Grid;
