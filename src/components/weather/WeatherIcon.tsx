import { 
  Sun, 
  Cloud, 
  CloudRain, 
  CloudSnow, 
  CloudLightning, 
  CloudFog, 
  CloudDrizzle,
  CloudSun,
  Moon,
  CloudMoon
} from 'lucide-react';

interface WeatherIconProps {
  iconCode: string;
  className?: string;
  size?: number;
}

export const WeatherIcon = ({ iconCode, className = '', size = 48 }: WeatherIconProps) => {
  const isNight = iconCode.endsWith('n');
  const baseCode = iconCode.slice(0, 2);

  const getIcon = () => {
    switch (baseCode) {
      case '01':
        return isNight ? (
          <Moon className={`text-yellow-300 ${className}`} size={size} />
        ) : (
          <Sun className={`text-sun-yellow animate-spin-slow ${className}`} size={size} />
        );
      case '02':
        return isNight ? (
          <CloudMoon className={`text-weather-cloud ${className}`} size={size} />
        ) : (
          <CloudSun className={`text-sun-yellow ${className}`} size={size} />
        );
      case '03':
      case '04':
        return <Cloud className={`text-weather-cloud ${className}`} size={size} />;
      case '09':
        return <CloudDrizzle className={`text-weather-rain ${className}`} size={size} />;
      case '10':
        return <CloudRain className={`text-weather-rain ${className}`} size={size} />;
      case '11':
        return <CloudLightning className={`text-yellow-400 ${className}`} size={size} />;
      case '13':
        return <CloudSnow className={`text-blue-200 ${className}`} size={size} />;
      case '50':
        return <CloudFog className={`text-weather-cloud ${className}`} size={size} />;
      default:
        return <Sun className={`text-sun-yellow ${className}`} size={size} />;
    }
  };

  return (
    <div className="animate-float">
      {getIcon()}
    </div>
  );
};
