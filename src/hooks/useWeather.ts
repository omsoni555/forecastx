import { useState, useEffect, useCallback } from 'react';
import { WeatherData, ForecastData, AirQualityData } from '@/types/weather';

const API_KEY = '4d8fb5b93d4af21d66a2948710284366'; // Free tier API key for demo

export const useWeather = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastData | null>(null);
  const [airQuality, setAirQuality] = useState<AirQualityData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [city, setCity] = useState<string>('');

  const fetchWeatherByCoords = useCallback(async (lat: number, lon: number) => {
    setLoading(true);
    setError(null);
    
    try {
      const [weatherRes, forecastRes, airRes] = await Promise.all([
        fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`),
        fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`),
        fetch(`https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`)
      ]);

      if (!weatherRes.ok) throw new Error('Failed to fetch weather data');
      
      const weatherData = await weatherRes.json();
      const forecastData = await forecastRes.json();
      const airData = await airRes.json();

      setWeather(weatherData);
      setForecast(forecastData);
      setAirQuality(airData);
      setCity(weatherData.name);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch weather');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchWeatherByCity = useCallback(async (cityName: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const geoRes = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${cityName}&limit=1&appid=${API_KEY}`
      );
      const geoData = await geoRes.json();
      
      if (!geoData.length) {
        throw new Error('City not found');
      }

      await fetchWeatherByCoords(geoData[0].lat, geoData[0].lon);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch weather');
      setLoading(false);
    }
  }, [fetchWeatherByCoords]);

  const getCurrentLocation = useCallback(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeatherByCoords(position.coords.latitude, position.coords.longitude);
        },
        (err) => {
          console.error('Geolocation error:', err);
          // Default to London if geolocation fails
          fetchWeatherByCity('London');
        }
      );
    } else {
      fetchWeatherByCity('London');
    }
  }, [fetchWeatherByCoords, fetchWeatherByCity]);

  useEffect(() => {
    getCurrentLocation();
  }, [getCurrentLocation]);

  return {
    weather,
    forecast,
    airQuality,
    loading,
    error,
    city,
    setCity,
    fetchWeatherByCity,
    getCurrentLocation,
  };
};
