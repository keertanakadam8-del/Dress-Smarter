/// <reference types="vite/client" />
import axios from 'axios';

export interface WeatherData {
  temp: number;
  category: 'hot' | 'cold' | 'all';
  description: string;
  isRainy: boolean;
}

export async function getCurrentWeather(lat: number, lon: number): Promise<WeatherData> {
  const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
  
  if (!apiKey) {
    throw new Error('Weather API key not found. Please add VITE_WEATHER_API_KEY to your environment variables.');
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
  const response = await axios.get(url);
  const temp = response.data.main.temp;
  
  let category: 'hot' | 'cold' | 'all' = 'all';
  if (temp > 28) category = 'hot';
  else if (temp < 18) category = 'cold';
  else category = 'all'; 
  
  return {
    temp,
    category,
    description: response.data.weather[0].description,
    isRainy: response.data.weather[0].main.toLowerCase().includes('rain')
  };
}

export function getMockWeather(): WeatherData {
  return {
    temp: 24,
    category: 'all',
    description: 'clear sky (mocked)',
    isRainy: false
  };
}
