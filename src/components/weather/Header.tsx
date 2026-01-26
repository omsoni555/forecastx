import { useState, useRef, useEffect } from 'react';
import { MapPin, Search, Navigation, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useCitySuggestions, CitySuggestion } from '@/hooks/useCitySuggestions';
import { cn } from '@/lib/utils';

interface HeaderProps {
  city: string;
  onSearch: (city: string) => void;
  onGetLocation: () => void;
}

export const Header = ({ city, onSearch, onGetLocation }: HeaderProps) => {
  const [searchValue, setSearchValue] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const { suggestions, loading, clearSuggestions } = useCitySuggestions(searchValue);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchValue.trim()) {
      onSearch(searchValue.trim());
      setSearchValue('');
      setIsOpen(false);
      clearSuggestions();
    }
  };

  const handleSelectCity = (suggestion: CitySuggestion) => {
    const cityName = suggestion.state 
      ? `${suggestion.name}, ${suggestion.state}, ${suggestion.country}`
      : `${suggestion.name}, ${suggestion.country}`;
    onSearch(suggestion.name);
    setSearchValue('');
    setIsOpen(false);
    clearSuggestions();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
    setIsOpen(true);
  };

  const handleInputFocus = () => {
    if (searchValue.length >= 2) {
      setIsOpen(true);
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current && 
        !dropdownRef.current.contains(event.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const showDropdown = isOpen && (suggestions.length > 0 || loading);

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
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground z-10" />
              <Input
                ref={inputRef}
                type="text"
                placeholder="Search city..."
                value={searchValue}
                onChange={handleInputChange}
                onFocus={handleInputFocus}
                className="pl-10 bg-primary-foreground/90 border-0 focus-visible:ring-primary-foreground/50 placeholder:text-muted-foreground/70"
                autoComplete="off"
              />
              
              {/* Suggestions Dropdown */}
              {showDropdown && (
                <div 
                  ref={dropdownRef}
                  className="absolute top-full left-0 right-0 mt-1 bg-popover border border-border rounded-md shadow-lg z-50 overflow-hidden animate-fade-in"
                >
                  {loading ? (
                    <div className="flex items-center justify-center py-4 text-muted-foreground">
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                      <span className="text-sm">Searching...</span>
                    </div>
                  ) : (
                    <ul className="py-1">
                      {suggestions.map((suggestion, index) => (
                        <li key={`${suggestion.lat}-${suggestion.lon}-${index}`}>
                          <button
                            type="button"
                            onClick={() => handleSelectCity(suggestion)}
                            className={cn(
                              "w-full px-4 py-2.5 text-left text-sm transition-colors",
                              "hover:bg-accent hover:text-accent-foreground",
                              "focus:bg-accent focus:text-accent-foreground focus:outline-none",
                              "flex items-center gap-2"
                            )}
                          >
                            <MapPin className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                            <div className="flex flex-col">
                              <span className="font-medium text-foreground">
                                {suggestion.name}
                              </span>
                              <span className="text-xs text-muted-foreground">
                                {suggestion.state ? `${suggestion.state}, ` : ''}{suggestion.country}
                              </span>
                            </div>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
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
