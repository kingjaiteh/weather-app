import { useState } from "react";
import { weatherService } from "../services/weatherService";
import { type WeatherData } from "../types/weather.types";

export const useWeather = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchWeather = async (city: string) => {
    try {
      setLoading(true);
      setError(null);

      const data = await weatherService.getCurrentWeather(city);
      setWeather(data);
    } catch (err) {
      setError("City not Found or API error");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const fetchWeatherByLocation = async () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          setLoading(true);
          setError(null);

          const data = await weatherService.getWeatherbyCoords(
            position.coords.latitude,
            position.coords.longitude
          );
          setWeather(data);
        } catch (err) {
          setError("failed to fetch weather");
        } finally {
          setLoading(false);
        }
      },
      () => {
        setError("Location permission denies");
      }
    );
  };
  return {
    weather,
    loading,
    error,
    fetchWeather,
    fetchWeatherByLocation,
  };
};
