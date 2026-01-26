import { Cloud, Sun } from 'lucide-react';

export const LoadingState = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background">
      <div className="relative">
        <Sun className="w-20 h-20 text-sun-yellow animate-spin-slow" />
        <Cloud className="w-12 h-12 text-weather-cloud absolute -bottom-2 -right-2 animate-bounce-subtle" />
      </div>
      <p className="mt-6 text-xl font-medium text-muted-foreground animate-pulse">
        Loading weather data...
      </p>
      <p className="mt-2 text-sm text-muted-foreground">
        Detecting your location
      </p>
    </div>
  );
};
