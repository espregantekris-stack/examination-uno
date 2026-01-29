import { useState, useRef, useEffect } from "react";
import axios from "axios";
import "./App.css";

import Collections from "./components/Collections";
import Panels from "./components/Panel";
import SearchControls from "./components/Search";
import Grid from "./components/Grids";
import Pages from "./components/Pages";

function App() {
  const API_URL = "https://api.unsplash.com/search/photos";
  const IMAGES_PER_PAGE = 24;

  const [query, setQuery] = useState("unsplash");
  const [images, setImages] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(false);

  const categories = [
    "Students & School",
    "Technology",
    "Architecture",
    "Nature",
    "Food",
    "Health",
    "Fitness",
  ];
  const [activeCategory, setActiveCategory] = useState(null);

  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
    handleSearch();
  }, []);

  const handleSearch = async (page = 1) => {
    if (!query) return;

    setLoading(true);
    setCurrentPage(page);

    try {
      const { data } = await axios.get(
        `${API_URL}?query=${query}&page=${page}&per_page=${IMAGES_PER_PAGE}`,
        {
          headers: {
            Authorization: `Client-ID ${import.meta.env.VITE_API_KEY}`,
          },
        },
      );

      setImages(data.results);
      setTotalResults(data.total);
    } catch (error) {
      console.error("Error fetching images:", error);
    } finally {
      setLoading(false);
    }
  };

  const totalPages = Math.ceil(totalResults / IMAGES_PER_PAGE);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="w-full border-b border-slate-800 bg-linear-to-b from-slate-900 to-slate-900/80 backdrop-blur">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-emerald-500 flex items-center justify-center text-black font-semibold text-sm">
              UG
            </div>
            <div>
              <p className="text-xs text-slate-400 tracking-wide">
                UNSPLASH GALLERY
              </p>
              <p className="text-sm font-medium">Kristan Lance Espregante</p>
            </div>
          </div>

          <button className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-300">
            ✕
          </button>

          <button className="px-4 py-1.5 rounded-full border border-emerald-500 text-emerald-400 text-xs hover:bg-emerald-500 hover:text-black transition">
            Collections
          </button>
        </div>
      </header>

      <div className="p-6 max-w-7xl mx-auto text-white">
        <Panels imagesPerPage={IMAGES_PER_PAGE} />

        <SearchControls
          query={query}
          setQuery={setQuery}
          onSearch={handleSearch}
          inputRef={inputRef}
          categories={categories}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
        />

        {loading && <p className="text-center text-slate-400">Loading…</p>}

        <Grid images={images} />

        <Collections
          onSelect={(query) => {
            setQuery(query);
            setActiveCategory(null);
            handleSearch(1);
          }}
        />

        <Pages
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handleSearch}
        />
      </div>
    </div>
  );
}

export default App;
