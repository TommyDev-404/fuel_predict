import { Fuel, MapPin, Navigation, Star, Filter } from "lucide-react";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { ScrollArea } from "../components/ui/scroll-area";
import { Button } from "../components/ui/button";
import { useState } from "react";

interface GasStation {
  id: string;
  name: string;
  brand: string;
  distance: number;
  price: number;
  rating: number;
  address: string;
}

const mockGasStations: GasStation[] = [
  { id: "1", name: "Petron EDSA", brand: "Petron", distance: 1.2, price: 64.50, rating: 4.5, address: "EDSA cor. Quezon Ave" },
  { id: "2", name: "Shell Quezon Ave", brand: "Shell", distance: 1.8, price: 65.00, rating: 4.3, address: "Quezon Avenue" },
  { id: "3", name: "Caltex Timog", brand: "Caltex", distance: 2.1, price: 64.80, rating: 4.6, address: "Timog Avenue" },
  { id: "4", name: "Petron Espana", brand: "Petron", distance: 2.5, price: 64.50, rating: 4.4, address: "Espana Boulevard" },
  { id: "5", name: "Seaoil Morayta", brand: "Seaoil", distance: 3.0, price: 62.90, rating: 4.2, address: "Morayta Street" },
  { id: "6", name: "Shell España", brand: "Shell", distance: 3.5, price: 65.20, rating: 4.1, address: "España Boulevard" },
  { id: "7", name: "Caltex Roxas Blvd", brand: "Caltex", distance: 4.0, price: 64.90, rating: 4.5, address: "Roxas Boulevard" },
  { id: "8", name: "Petron Taft Ave", brand: "Petron", distance: 4.2, price: 64.60, rating: 4.3, address: "Taft Avenue" },
];

export function StationsPage() {
  const [sortBy, setSortBy] = useState<"distance" | "price">("distance");

  const getBrandColor = (brand: string) => {
    const colors: Record<string, string> = {
      Petron: "bg-red-100 text-red-700 border-red-200",
      Shell: "bg-yellow-100 text-yellow-700 border-yellow-200",
      Caltex: "bg-blue-100 text-blue-700 border-blue-200",
      Seaoil: "bg-green-100 text-green-700 border-green-200",
    };
    return colors[brand] || "bg-gray-100 text-gray-700 border-gray-200";
  };

  const sortedStations = [...mockGasStations].sort((a, b) => {
    if (sortBy === "distance") return a.distance - b.distance;
    return a.price - b.price;
  });

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] pb-2">
      <div className="px-4 py-4 bg-white border-b border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <Fuel className="size-6 text-blue-600" />
              Gas Stations
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              {sortedStations.length} stations nearby
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSortBy(sortBy === "distance" ? "price" : "distance")}
            className="flex items-center gap-2 border-gray-200 text-stone-600"
          >
            <Filter className="size-4" />
            {sortBy === "distance" ? "Distance" : "Price"}
          </Button>
        </div>

        {/* Price Range */}
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-500">Lowest: ₱{Math.min(...mockGasStations.map(s => s.price)).toFixed(2)}/L</span>
          <span className="text-gray-500">Highest: ₱{Math.max(...mockGasStations.map(s => s.price)).toFixed(2)}/L</span>
        </div>
      </div>

      <ScrollArea className="max-h-screen overflow-y-auto">
        <div className="p-4 space-y-3">
          {sortedStations.map((station) => (
            <Card
              key={station.id}
              className="p-4 hover:border-blue-300 transition-colors border-gray-200"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 mb-1">{station.name}</h4>
                  <p className="text-xs text-gray-500 flex items-center gap-1">
                    <MapPin className="size-3" />
                    {station.address}
                  </p>
                </div>
                <Badge className={getBrandColor(station.brand)}>
                  {station.brand}
                </Badge>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-3">
                <div className="bg-blue-50 rounded-lg p-3">
                  <p className="text-xs text-blue-600 mb-1">Distance</p>
                  <p className="text-lg font-bold text-blue-900">{station.distance.toFixed(1)}</p>
                  <p className="text-xs text-blue-600">km away</p>
                </div>
                <div className="bg-green-50 rounded-lg p-3">
                  <p className="text-xs text-green-600 mb-1">Price/L</p>
                  <p className="text-lg font-bold text-green-900">₱{station.price.toFixed(2)}</p>
                  <p className="text-xs text-green-600">per liter</p>
                </div>
                <div className="bg-yellow-50 rounded-lg p-3">
                  <p className="text-xs text-yellow-600 mb-1">Rating</p>
                  <p className="text-lg font-bold text-yellow-900 flex items-center gap-1">
                    <Star className="size-4 fill-yellow-400 text-yellow-400" />
                    {station.rating}
                  </p>
                </div>
              </div>

              <Button className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white">
                <Navigation className="size-4" />
                Navigate
              </Button>
            </Card>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
