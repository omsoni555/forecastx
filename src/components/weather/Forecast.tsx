import { ForecastData } from '@/types/weather';
import { WeatherIcon } from './WeatherIcon';

interface ForecastProps {
  forecast: ForecastData;
}

export const Forecast = ({ forecast }: ForecastProps) => {
  // Get one forecast per day (around noon)
  const dailyForecasts = forecast.list.filter((item) => {
    const hour = new Date(item.dt * 1000).getHours();
    return hour >= 11 && hour <= 13;
  }).slice(0, 7);

  const formatDay = (timestamp: number) => {
    const date = new Date(timestamp * 1000);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    }
    if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    }
    return date.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' });
  };

  return (
    <div className="mt-8 animate-fade-in-up">
      <h2 className="text-2xl font-bold mb-6">7 Day Forecast</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
        {dailyForecasts.map((day, index) => (
          <div
            key={day.dt}
            className="bg-card rounded-2xl shadow-card p-4 text-center transition-all duration-500 hover:shadow-card-hover hover:-translate-y-2 hover:scale-105 group"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <p className="text-sm font-medium text-muted-foreground mb-2">
              {formatDay(day.dt)}
            </p>
            <div className="my-3 flex justify-center transform transition-transform duration-300 group-hover:scale-110">
              <WeatherIcon iconCode={day.weather[0].icon} size={40} />
            </div>
            <p className="text-2xl font-bold">{Math.round(day.main.temp)}°C</p>
            <div className="flex justify-center gap-2 mt-2 text-xs text-muted-foreground">
              <span className="text-red-400">{Math.round(day.main.temp_max)}°</span>
              <span>/</span>
              <span className="text-blue-400">{Math.round(day.main.temp_min)}°</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
