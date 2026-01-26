import { Cloud, Github, Heart } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="gradient-sky py-8 px-4 mt-auto">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-primary-foreground">
            <Cloud className="w-6 h-6 animate-bounce-subtle" />
            <span className="text-xl font-bold">WeatherNow</span>
          </div>
          
          <div className="flex items-center gap-2 text-primary-foreground/80 text-sm">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-400 animate-pulse" fill="currentColor" />
            <span>using OpenWeatherMap API</span>
          </div>
          
          <div className="flex items-center gap-4">
            <a 
              href="https://openweathermap.org/api" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-300 text-sm hover:underline"
            >
              Weather Data
            </a>
            <a 
              href="#" 
              className="text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-300"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-primary-foreground/20 text-center text-primary-foreground/60 text-sm">
          © {new Date().getFullYear()} WeatherNow. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
