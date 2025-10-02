import { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [city, setCity] = useState("");

  return (
    <div className="flex gap-3 items-center justify-center mt-6">
      <input
        type="text"
        placeholder="🔍 Type city name..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="px-4 py-2 rounded-xl bg-glass text-white backdrop-blur-sm border border-white/30 focus:outline-none focus:ring-2 focus:ring-neon"
      />
      <button
        onClick={() => onSearch(city)}
        className="bg-neon text-dark px-4 py-2 rounded-xl hover:scale-105 transition font-semibold"
      >
        Search
      </button>
    </div>
  );
};

export default SearchBar;