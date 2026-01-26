import { WeatherData, AirQualityData } from '@/types/weather';
import { Gauge, Droplets, Cloud, Wind, Compass, Eye } from 'lucide-react';

interface WeatherDetailsProps {
  weather: WeatherData;
  airQuality: AirQualityData | null;
}

const getAQILevel = (aqi: number) => {
  switch (aqi) {
    case 1: return { label: 'Good', color: 'bg-green-500', width: '20%' };
    case 2: return { label: 'Fair', color: 'bg-yellow-500', width: '40%' };
    case 3: return { label: 'Moderate', color: 'bg-orange-500', width: '60%' };
    case 4: return { label: 'Poor', color: 'bg-red-500', width: '80%' };
    case 5: return { label: 'Very Poor', color: 'bg-purple-500', width: '100%' };
    default: return { label: 'Unknown', color: 'bg-gray-500', width: '0%' };
  }
};

const getWindDirection = (deg: number) => {
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return directions[Math.round(deg / 45) % 8];
};

export const WeatherDetails = ({ weather, airQuality }: WeatherDetailsProps) => {
  const aqi = airQuality?.list[0]?.main.aqi || 0;
  const aqiInfo = getAQILevel(aqi);

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold mb-6 animate-fade-in-up">Weather Today</h2>
      
      {/* Air Quality */}
      {airQuality && (
        <div className="bg-card rounded-2xl shadow-card p-6 mb-6 transition-all duration-500 hover:shadow-card-hover animate-fade-in-up">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Air Quality Index</h3>
            <span className={`px-3 py-1 rounded-full text-primary-foreground text-sm font-medium ${aqiInfo.color}`}>
              {aqiInfo.label}
            </span>
          </div>
          <div className="h-3 bg-muted rounded-full overflow-hidden">
            <div 
              className={`h-full ${aqiInfo.color} transition-all duration-1000 ease-out rounded-full`}
              style={{ width: aqiInfo.width }}
            />
          </div>
          <div className="flex justify-between mt-2 text-xs text-muted-foreground">
            <span>Good</span>
            <span>Fair</span>
            <span>Moderate</span>
            <span>Poor</span>
            <span>Very Poor</span>
          </div>
        </div>
      )}

      {/* Weather Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {/* Pressure */}
        <div className="bg-card rounded-2xl shadow-card p-5 transition-all duration-500 hover:shadow-card-hover hover:-translate-y-2 hover:scale-105 animate-fade-in-up animation-delay-100 group">
          <div className="flex items-center gap-2 mb-3">
            <Gauge className="w-5 h-5 text-primary transition-transform duration-300 group-hover:rotate-12" />
            <span className="text-xs text-muted-foreground">Pressure</span>
          </div>
          <p className="text-2xl font-bold">{weather.main.pressure}</p>
          <p className="text-xs text-muted-foreground">hPa</p>
        </div>

        {/* Humidity */}
        <div className="bg-card rounded-2xl shadow-card p-5 transition-all duration-500 hover:shadow-card-hover hover:-translate-y-2 hover:scale-105 animate-fade-in-up animation-delay-200 group">
          <div className="flex items-center gap-2 mb-3">
            <Droplets className="w-5 h-5 text-weather-rain transition-transform duration-300 group-hover:scale-110" />
            <span className="text-xs text-muted-foreground">Humidity</span>
          </div>
          <p className="text-2xl font-bold">{weather.main.humidity}%</p>
          <div className="mt-2 h-1.5 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-weather-rain rounded-full transition-all duration-1000"
              style={{ width: `${weather.main.humidity}%` }}
            />
          </div>
        </div>

        {/* Clouds */}
        <div className="bg-card rounded-2xl shadow-card p-5 transition-all duration-500 hover:shadow-card-hover hover:-translate-y-2 hover:scale-105 animate-fade-in-up animation-delay-300 group">
          <div className="flex items-center gap-2 mb-3">
            <Cloud className="w-5 h-5 text-weather-cloud transition-transform duration-300 group-hover:translate-x-1" />
            <span className="text-xs text-muted-foreground">Clouds</span>
          </div>
          <p className="text-2xl font-bold">{weather.clouds.all}%</p>
          <p className="text-xs text-muted-foreground">coverage</p>
        </div>

        {/* Wind Direction */}
        <div className="bg-card rounded-2xl shadow-card p-5 transition-all duration-500 hover:shadow-card-hover hover:-translate-y-2 hover:scale-105 animate-fade-in-up animation-delay-400 group">
          <div className="flex items-center gap-2 mb-3">
            <Compass className="w-5 h-5 text-accent transition-transform duration-300 group-hover:rotate-45" />
            <span className="text-xs text-muted-foreground">Wind Dir</span>
          </div>
          <div className="relative w-12 h-12 mx-auto">
            <div className="absolute inset-0 border-2 border-muted rounded-full" />
            <div 
              className="absolute top-1/2 left-1/2 w-0.5 h-5 bg-primary origin-bottom transition-transform duration-500"
              style={{ transform: `translate(-50%, -100%) rotate(${weather.wind.deg}deg)` }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xs font-bold">{getWindDirection(weather.wind.deg)}</span>
            </div>
          </div>
        </div>

        {/* Wind Speed */}
        <div className="bg-card rounded-2xl shadow-card p-5 transition-all duration-500 hover:shadow-card-hover hover:-translate-y-2 hover:scale-105 animate-fade-in-up animation-delay-500 group">
          <div className="flex items-center gap-2 mb-3">
            <Wind className="w-5 h-5 text-primary transition-transform duration-300 group-hover:translate-x-2" />
            <span className="text-xs text-muted-foreground">Wind</span>
          </div>
          <p className="text-2xl font-bold">{weather.wind.speed.toFixed(1)}</p>
          <p className="text-xs text-muted-foreground">m/s</p>
        </div>

        {/* Visibility */}
        <div className="bg-card rounded-2xl shadow-card p-5 transition-all duration-500 hover:shadow-card-hover hover:-translate-y-2 hover:scale-105 animate-fade-in-up group">
          <div className="flex items-center gap-2 mb-3">
            <Eye className="w-5 h-5 text-accent transition-transform duration-300 group-hover:scale-110" />
            <span className="text-xs text-muted-foreground">Visibility</span>
          </div>
          <p className="text-2xl font-bold">{(weather.visibility / 1000).toFixed(1)}</p>
          <p className="text-xs text-muted-foreground">km</p>
        </div>
      </div>
    </div>
  );
};
