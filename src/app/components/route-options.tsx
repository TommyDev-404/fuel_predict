import { Zap, Leaf, Clock, TrendingDown } from "lucide-react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

interface RouteOption {
  id: string;
  type: "fastest" | "shortest" | "eco";
  name: string;
  icon: any;
  distance: number;
  duration: number;
  fuelConsumption: number;
  cost: number;
  description: string;
}

interface RouteOptionsProps {
  distance: number;
  avgConsumption: number;
  fuelPrice: number;
  avgSpeed: number;
  onSelectRoute: (route: RouteOption) => void;
}

export function RouteOptions({ distance, avgConsumption, fuelPrice, avgSpeed, onSelectRoute }: RouteOptionsProps) {
  // Calculate different route options
  const routes: RouteOption[] = [
    {
      id: "fastest",
      type: "fastest",
      name: "Fastest Route",
      icon: Zap,
      distance: distance * 1.1, // 10% longer but faster
      duration: (distance * 1.1) / (avgSpeed * 1.3), // 30% faster speed
      fuelConsumption: (distance * 1.1) / (avgConsumption * 0.9), // 10% more fuel (highway)
      cost: ((distance * 1.1) / (avgConsumption * 0.9)) * fuelPrice,
      description: "Via highway, less traffic",
    },
    {
      id: "shortest",
      type: "shortest",
      name: "Shortest Route",
      icon: TrendingDown,
      distance: distance,
      duration: distance / avgSpeed,
      fuelConsumption: distance / avgConsumption,
      cost: (distance / avgConsumption) * fuelPrice,
      description: "Direct path, moderate traffic",
    },
    {
      id: "eco",
      type: "eco",
      name: "Eco-Friendly",
      icon: Leaf,
      distance: distance * 0.95, // Slightly shorter
      duration: (distance * 0.95) / (avgSpeed * 0.8), // Slower speed
      fuelConsumption: (distance * 0.95) / (avgConsumption * 1.15), // 15% better fuel efficiency
      cost: ((distance * 0.95) / (avgConsumption * 1.15)) * fuelPrice,
      description: "Optimize for fuel savings",
    },
  ];

  const formatTime = (hours: number) => {
    const h = Math.floor(hours);
    const m = Math.round((hours - h) * 60);
    if (h > 0) return `${h}h ${m}m`;
    return `${m} min`;
  };

  return (
    <div className="px-4 py-4 bg-white">
      <h3 className="text-lg font-semibold mb-3 text-gray-900">Route Options</h3>
      
      <div className="space-y-3">
        {routes.map((route) => {
          const Icon = route.icon;
          const savings = routes[1].cost - route.cost;
          
          return (
            <Card
              key={route.id}
              onClick={() => onSelectRoute(route)}
              className="p-4 cursor-pointer hover:border-blue-400 hover:shadow-md transition-all group border-gray-200"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${
                    route.type === "fastest" ? "bg-purple-100" :
                    route.type === "eco" ? "bg-green-100" : "bg-blue-100"
                  }`}>
                    <Icon className={`size-5 ${
                      route.type === "fastest" ? "text-purple-600" :
                      route.type === "eco" ? "text-green-600" : "text-blue-600"
                    }`} />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{route.name}</h4>
                    <p className="text-xs text-gray-500">{route.description}</p>
                  </div>
                </div>
                {savings > 0 && (
                  <Badge className="bg-green-100 text-green-700 border-green-200">
                    Save ₱{savings.toFixed(0)}
                  </Badge>
                )}
                {savings < 0 && (
                  <Badge className="bg-orange-100 text-orange-700 border-orange-200">
                    +₱{Math.abs(savings).toFixed(0)}
                  </Badge>
                )}
              </div>

              <div className="grid grid-cols-4 gap-3 text-xs">
                <div>
                  <p className="text-gray-500 mb-1">Distance</p>
                  <p className="font-medium text-gray-900">{route.distance.toFixed(1)} km</p>
                </div>
                <div>
                  <p className="text-gray-500 mb-1">Time</p>
                  <p className="font-medium text-gray-900">{formatTime(route.duration)}</p>
                </div>
                <div>
                  <p className="text-gray-500 mb-1">Fuel</p>
                  <p className="font-medium text-gray-900">{route.fuelConsumption.toFixed(2)} L</p>
                </div>
                <div>
                  <p className="text-gray-500 mb-1">Cost</p>
                  <p className="font-medium text-green-600">₱{route.cost.toFixed(0)}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export type { RouteOption };
