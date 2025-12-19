import { useState } from "react";
import { Search, MapPin } from "lucide-react";

interface SearchBarProps {
  onSearch: (city: string) => void;
  onLocationClick: () => void;
  loading: boolean;
}

export const SearchBar = ({
  onSearch,
  onLocationClick,
  loading,
}: SearchBarProps) => {
  const [input, setInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSearch(input.trim());
      setInput("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto mb-8">
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter city name..."
            disabled={loading}
            className="w-full px-4 py-3 pl-12 rounded-lg border-2 border-gray-300 
                     focus:border-blue-500 focus:outline-none disabled:bg-gray-100
                     text-lg"
          />
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            size={20}
          />
        </div>
        <button
          type="button"
          onClick={onLocationClick}
          disabled={loading}
          className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600
                   disabled:bg-gray-400 transition-colors flex items-center gap-2"
        >
          <MapPin size={20} />
          <span className="hidden sm:inline">Location</span>
        </button>
      </div>
    </form>
  );
};
