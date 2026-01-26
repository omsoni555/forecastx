import { WeatherData } from '@/types/weather';
import { WeatherIcon } from './WeatherIcon';
import { Sunrise, Sunset, Thermometer, ThermometerSnowflake } from 'lucide-react';

interface CurrentWeatherProps {
  weather: WeatherData;
}

export const CurrentWeather = ({ weather }: CurrentWeatherProps) => {
  const formatTime = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Main Temperature Card */}
      <div className="bg-card rounded-2xl shadow-card p-8 transition-all duration-500 hover:shadow-card-hover hover:-translate-y-1 animate-fade-in-up">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-7xl md:text-8xl font-bold text-gradient">
              {Math.round(weather.main.temp)}°C
            </div>
            <p className="text-xl text-muted-foreground mt-2 capitalize">
              {weather.weather[0].description}
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Today · Feels like {Math.round(weather.main.feels_like)}°C
            </p>
          </div>
          <WeatherIcon iconCode={weather.weather[0].icon} size={100} />
        </div>
      </div>

      {/* Sun Times & Temperature Range */}
      <div className="grid grid-rows-2 gap-6">
        {/* Sunrise & Sunset */}
        <div className="bg-card rounded-2xl shadow-card p-6 transition-all duration-500 hover:shadow-card-hover hover:-translate-y-1 animate-fade-in-up animation-delay-100">
          <h3 className="text-sm font-medium text-muted-foreground mb-4">Sunrise & Sunset</h3>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3 group">
              <div className="p-3 bg-gradient-to-br from-sun-orange to-sun-yellow rounded-xl transition-transform duration-300 group-hover:scale-110">
                <Sunrise className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <p className="text-2xl font-semibold">{formatTime(weather.sys.sunrise)}</p>
                <p className="text-xs text-muted-foreground">Sunrise</p>
              </div>
            </div>
            <div className="flex items-center gap-3 group">
              <div className="p-3 bg-gradient-to-br from-orange-400 to-pink-500 rounded-xl transition-transform duration-300 group-hover:scale-110">
                <Sunset className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <p className="text-2xl font-semibold">{formatTime(weather.sys.sunset)}</p>
                <p className="text-xs text-muted-foreground">Sunset</p>
              </div>
            </div>
          </div>
        </div>

        {/* Max & Min Temperature */}
        <div className="bg-card rounded-2xl shadow-card p-6 transition-all duration-500 hover:shadow-card-hover hover:-translate-y-1 animate-fade-in-up animation-delay-200">
          <h3 className="text-sm font-medium text-muted-foreground mb-4">Maximum & Minimum</h3>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3 group">
              <div className="p-3 bg-gradient-to-br from-red-400 to-orange-400 rounded-xl transition-transform duration-300 group-hover:scale-110">
                <Thermometer className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <p className="text-2xl font-semibold">{Math.round(weather.main.temp_max)}°C</p>
                <p className="text-xs text-muted-foreground">Maximum</p>
              </div>
            </div>
            <div className="flex items-center gap-3 group">
              <div className="p-3 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-xl transition-transform duration-300 group-hover:scale-110">
                <ThermometerSnowflake className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <p className="text-2xl font-semibold">{Math.round(weather.main.temp_min)}°C</p>
                <p className="text-xs text-muted-foreground">Minimum</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
