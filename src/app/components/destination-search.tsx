import { useState, useEffect, useRef } from "react";
import { Search, MapPin, X } from "lucide-react";
import { Input } from "./ui/input";
import { Card } from "./ui/card";

interface Location {
  lat: number;
  lng: number;
  name: string;
}

interface DestinationSearchProps {
  onSelectDestination: (location: Location) => void;
  currentDestination: Location | null;
}

// Mock popular destinations in Manila/Philippines
const popularDestinations: Location[] = [
  { lat: 14.5995, lng: 150.21312, name: "Manila City Hall" },
  { lat: 14.5547, lng: 121.0244, name: "Makati Central Business District" },
  { lat: 14.6760, lng: 121.0437, name: "SM North EDSA" },
  { lat: 14.5794, lng: 121.0359, name: "BGC, Taguig" },
  { lat: 14.6091, lng: 121.0223, name: "Quezon City Circle" },
  { lat: 14.5378, lng: 121.0199, name: "Mall of Asia" },
];

export function DestinationSearch({ onSelectDestination, currentDestination }: DestinationSearchProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredDestinations, setFilteredDestinations] = useState<Location[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (searchQuery.trim()) {
      const filtered = popularDestinations.filter(dest =>
        dest.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredDestinations(filtered);
      setShowSuggestions(true);
    } else {
      setFilteredDestinations(popularDestinations);
      setShowSuggestions(false);
    }
  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelectDestination = (location: Location) => {
    setSearchQuery(location.name);
    setShowSuggestions(false);
    onSelectDestination(location);
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    setShowSuggestions(false);
  };

  return (
    <div ref={searchRef} className="px-4 py-3 bg-white relative">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-5 text-gray-400" />
        <Input
          type="text"
          placeholder="Where do you want to go?"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onFocus={() => setShowSuggestions(true)}
          className="pl-10 pr-10 py-6 text-base rounded-full border-2 border-gray-200 focus:border-blue-500"
        />
        {searchQuery && (
          <button
            onClick={handleClearSearch}
            className="absolute right-3 top-1/2 transform -translate-y-1/2"
          >
            <X className="size-5 text-gray-400 hover:text-gray-600" />
          </button>
        )}
      </div>

      {showSuggestions && (
        <Card className="absolute left-4 right-4 mt-2 max-h-64 overflow-y-auto z-50 shadow-lg bg-white border-gray-100">
          {filteredDestinations.length > 0 ? (
            <div className="py-2">
              {filteredDestinations.map((dest, index) => (
                <button
                  key={index}
                  onClick={() => handleSelectDestination(dest)}
                  className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left"
                >
                  <MapPin className="size-5 text-gray-500 flex-shrink-0" />
                  <span className="text-gray-900">{dest.name}</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="px-4 py-6 text-center text-gray-500">
              No destinations found
            </div>
          )}
        </Card>
      )}
    </div>
  );
}
