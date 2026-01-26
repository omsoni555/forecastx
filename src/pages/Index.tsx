import { useWeather } from '@/hooks/useWeather';
import { Header } from '@/components/weather/Header';
import { CurrentWeather } from '@/components/weather/CurrentWeather';
import { WeatherDetails } from '@/components/weather/WeatherDetails';
import { Forecast } from '@/components/weather/Forecast';
import { CityInfo } from '@/components/weather/CityInfo';
import { Footer } from '@/components/weather/Footer';
import { LoadingState } from '@/components/weather/LoadingState';
import { ErrorState } from '@/components/weather/ErrorState';

const Index = () => {
  const {
    weather,
    forecast,
    airQuality,
    loading,
    error,
    city,
    fetchWeatherByCity,
    getCurrentLocation,
  } = useWeather();

  if (loading) {
    return <LoadingState />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={getCurrentLocation} />;
  }

  if (!weather || !forecast) {
    return <ErrorState message="No weather data available" onRetry={getCurrentLocation} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header 
        city={city} 
        onSearch={fetchWeatherByCity} 
        onGetLocation={getCurrentLocation} 
      />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <CurrentWeather weather={weather} />
        <WeatherDetails weather={weather} airQuality={airQuality} />
        <Forecast forecast={forecast} />
        <CityInfo weather={weather} />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
