import { useState } from 'react';
import { MapPin, Search, Navigation } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  city: string;
  onSearch: (city: string) => void;
  onGetLocation: () => void;
}

export const Header = ({ city, onSearch, onGetLocation }: HeaderProps) => {
  const [searchValue, setSearchValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchValue.trim()) {
      onSearch(searchValue.trim());
      setSearchValue('');
    }
  };

  return (
    <header className="gradient-sky py-8 px-4 md:px-8">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 animate-fade-in-up">
            <div className="p-2 bg-primary-foreground/20 rounded-full backdrop-blur-sm">
              <MapPin className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground">
              {city || 'Weather'}
            </h1>
          </div>
          
          <form onSubmit={handleSubmit} className="flex gap-2 w-full md:w-auto animate-fade-in-up animation-delay-200">
            <div className="relative flex-1 md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search city..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="pl-10 bg-primary-foreground/90 border-0 focus-visible:ring-primary-foreground/50 placeholder:text-muted-foreground/70"
              />
            </div>
            <Button 
              type="button" 
              onClick={onGetLocation}
              variant="secondary"
              size="icon"
              className="bg-primary-foreground/20 hover:bg-primary-foreground/30 text-primary-foreground border-0 transition-all duration-300 hover:scale-105"
            >
              <Navigation className="w-4 h-4" />
            </Button>
            <Button 
              type="submit"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 transition-all duration-300 hover:scale-105"
            >
              Search
            </Button>
          </form>
        </div>
      </div>
    </header>
  );
};
