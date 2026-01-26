import { WeatherData } from '@/types/weather';
import { MapPin, Globe, Clock, Building } from 'lucide-react';

interface CityInfoProps {
  weather: WeatherData;
}

export const CityInfo = ({ weather }: CityInfoProps) => {
  const getTimezoneString = (offsetSeconds: number) => {
    const hours = Math.floor(Math.abs(offsetSeconds) / 3600);
    const minutes = Math.floor((Math.abs(offsetSeconds) % 3600) / 60);
    const sign = offsetSeconds >= 0 ? '+' : '-';
    return `UTC${sign}${hours}${minutes > 0 ? `:${minutes}` : ''}`;
  };

  const getLocalTime = () => {
    const utc = new Date().getTime() + new Date().getTimezoneOffset() * 60000;
    const localTime = new Date(utc + weather.timezone * 1000);
    return localTime.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };

  return (
    <div className="mt-8 mb-8 animate-fade-in-up">
      <h2 className="text-2xl font-bold mb-6">About {weather.name}</h2>
      <div className="bg-card rounded-2xl shadow-card p-6 transition-all duration-500 hover:shadow-card-hover">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Location */}
          <div className="flex items-start gap-4 group">
            <div className="p-3 gradient-sky rounded-xl transition-transform duration-300 group-hover:scale-110">
              <MapPin className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Location</p>
              <p className="text-lg font-semibold">{weather.name}</p>
              <p className="text-sm text-muted-foreground">{weather.sys.country}</p>
            </div>
          </div>

          {/* Coordinates */}
          <div className="flex items-start gap-4 group">
            <div className="p-3 bg-gradient-to-br from-accent to-primary rounded-xl transition-transform duration-300 group-hover:scale-110">
              <Globe className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Coordinates</p>
              <p className="text-lg font-semibold">
                {weather.coord.lat.toFixed(2)}°, {weather.coord.lon.toFixed(2)}°
              </p>
              <p className="text-sm text-muted-foreground">Lat, Lon</p>
            </div>
          </div>

          {/* Timezone */}
          <div className="flex items-start gap-4 group">
            <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl transition-transform duration-300 group-hover:scale-110">
              <Clock className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Local Time</p>
              <p className="text-lg font-semibold">{getLocalTime()}</p>
              <p className="text-sm text-muted-foreground">{getTimezoneString(weather.timezone)}</p>
            </div>
          </div>

          {/* Country Info */}
          <div className="flex items-start gap-4 group">
            <div className="p-3 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl transition-transform duration-300 group-hover:scale-110">
              <Building className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Country Code</p>
              <p className="text-lg font-semibold">{weather.sys.country}</p>
              <p className="text-sm text-muted-foreground">Weather Station</p>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-6 pt-6 border-t border-border">
          <div className="flex flex-wrap gap-4">
            <div className="px-4 py-2 bg-muted rounded-full transition-all duration-300 hover:bg-primary hover:text-primary-foreground cursor-default">
              <span className="text-sm">Sea Level: {weather.main.sea_level || 'N/A'} hPa</span>
            </div>
            <div className="px-4 py-2 bg-muted rounded-full transition-all duration-300 hover:bg-primary hover:text-primary-foreground cursor-default">
              <span className="text-sm">Ground Level: {weather.main.grnd_level || 'N/A'} hPa</span>
            </div>
            <div className="px-4 py-2 bg-muted rounded-full transition-all duration-300 hover:bg-primary hover:text-primary-foreground cursor-default">
              <span className="text-sm">Last Updated: {new Date(weather.dt * 1000).toLocaleTimeString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
