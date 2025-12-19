import { useWeather } from "./hooks/useWeather";
import { SearchBar } from "./components/SearchBar";
import { WeatherCard } from "./components/WeatherCard";
import { LoadingSpinner } from "./components/LoadingSpinner";
import { Cloud } from "lucide-react";

function App() {
  const { weather, loading, error, fetchWeather, fetchWeatherByLocation } =
    useWeather();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      {/* Header */}
      <header className="text-center mb-8">
        <div className="flex items-center justify-center gap-3 mb-2">
          <Cloud size={48} className="text-blue-600" />
          <h1 className="text-5xl font-bold text-gray-800">WeatherNow</h1>
        </div>
        <p className="text-gray-600 text-lg">
          Get real-time weather information for any city
        </p>
      </header>

      {/* Search Bar */}
      <SearchBar
        onSearch={fetchWeather}
        onLocationClick={fetchWeatherByLocation}
        loading={loading}
      />

      {/* Loading State */}
      {loading && <LoadingSpinner />}

      {/* Error State */}
      {error && !loading && (
        <div
          className="max-w-2xl mx-auto bg-red-100 border-2 border-red-400 
                      text-red-700 px-6 py-4 rounded-lg text-center"
        >
          <p className="font-semibold">{error}</p>
        </div>
      )}

      {/* Weather Display */}
      {weather && !loading && <WeatherCard weather={weather} />}

      {/* Initial State */}
      {!weather && !loading && !error && (
        <div className="text-center text-gray-500 py-12">
          <Cloud size={64} className="mx-auto mb-4 opacity-50" />
          <p className="text-xl">Search for a city to see the weather</p>
        </div>
      )}
    </div>
  );
}

export default App;
