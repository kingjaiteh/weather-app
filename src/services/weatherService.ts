import axios from "axios";
import { type WeatherData } from "../types/weather.types";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather?";

export const weatherService = {
  // get weather by city
  async getCurrentWeather(city: string): Promise<WeatherData> {
    const response = await axios.get(
      `${BASE_URL}q=${city}&appid=${API_KEY}&units=imperial`
    );
    return response.data;
  },

  // get weather by coordiantes
  async getWeatherbyCoords(lat: number, lon: number): Promise<WeatherData> {
    const response = await axios.get(
      `${BASE_URL}lat=${lat}&lon=${lon}&appid=${API_KEY}&units=imperial`
    );
    return response.data;
  },
};
