import { type WeatherData } from "../types/weather.types";
import { Wind, Droplets, Gauge } from "lucide-react";

interface WeatherCardProps {
  weather: WeatherData;
}

export const WeatherCard = ({ weather }: WeatherCardProps) => {
  const iconUrl = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`;

  return (
    <div
      className="max-w-2xl mx-auto bg-gradient-to-br from-blue-400 to-blue-600 
                    rounded-2xl shadow-2xl p-8 text-white"
    >
      {/* City Name */}
      <div className="text-center mb-6">
        <h2 className="text-4xl font-bold">
          {weather.name}, {weather.sys.country}
        </h2>
        <p className="text-xl capitalize mt-2">
          {weather.weather[0].description}
        </p>
      </div>

      {/* Main Temperature */}
      <div className="flex items-center justify-center mb-8">
        <img src={iconUrl} alt="weather" className="w-32 h-32" />
        <div className="text-7xl font-bold">
          {Math.round(weather.main.temp)}°F
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-3 gap-4 text-center">
        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
          <div className="flex justify-center mb-2">
            <Gauge size={24} />
          </div>
          <div className="text-sm opacity-90">Feels Like</div>
          <div className="text-2xl font-semibold">
            {Math.round(weather.main.feel_like)}°F
          </div>
        </div>

        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
          <div className="flex justify-center mb-2">
            <Droplets size={24} />
          </div>
          <div className="text-sm opacity-90">Humidity</div>
          <div className="text-2xl font-semibold">
            {weather.main.feel_like}%
          </div>
        </div>

        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
          <div className="flex justify-center mb-2">
            <Wind size={24} />
          </div>
          <div className="text-sm opacity-90">Wind Speed</div>
          <div className="text-2xl font-semibold">
            {Math.round(weather.wind.speed)} m/s
          </div>
        </div>
      </div>
    </div>
  );
};
