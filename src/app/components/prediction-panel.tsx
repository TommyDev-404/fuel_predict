import { Card } from "./ui/card";
import { Fuel, DollarSign, MapPin, Clock } from "lucide-react";

interface PredictionPanelProps {
  fuelConsumption: number | null; // liters
  fuelCost: number | null; // currency
  distance: number | null; // km
  travelTime: number | null; // minutes
}

export function PredictionPanel({ fuelConsumption, fuelCost, distance, travelTime }: PredictionPanelProps) {
  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins} min`;
  };

  const hasData = fuelConsumption !== null && fuelCost !== null && distance !== null && travelTime !== null;

  return (
    <div className="px-4 py-4 bg-white">
      <h3 className="text-lg font-semibold mb-3 text-gray-900">Fuel Prediction</h3>
      
      {!hasData ? (
        <Card className="p-6 text-center border-2 border-dashed border-gray-300">
          <p className="text-gray-500">Select a destination to see fuel predictions</p>
        </Card>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {/* Fuel Consumption */}
          <Card className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-blue-500 rounded-lg">
                <Fuel className="size-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-blue-700 mb-1">Fuel Needed</p>
                <p className="text-2xl font-bold text-blue-900">{fuelConsumption.toFixed(2)}</p>
                <p className="text-xs text-blue-600">liters</p>
              </div>
            </div>
          </Card>

          {/* Fuel Cost */}
          <Card className="p-4 bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-green-500 rounded-lg">
                <DollarSign className="size-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-green-700 mb-1">Estimated Cost</p>
                <p className="text-2xl font-bold text-green-900">₱{fuelCost.toFixed(0)}</p>
                <p className="text-xs text-green-600">pesos</p>
              </div>
            </div>
          </Card>

          {/* Distance */}
          <Card className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-purple-500 rounded-lg">
                <MapPin className="size-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-purple-700 mb-1">Distance</p>
                <p className="text-2xl font-bold text-purple-900">{distance.toFixed(1)}</p>
                <p className="text-xs text-purple-600">kilometers</p>
              </div>
            </div>
          </Card>

          {/* Travel Time */}
          <Card className="p-4 bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-orange-500 rounded-lg">
                <Clock className="size-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-orange-700 mb-1">Travel Time</p>
                <p className="text-2xl font-bold text-orange-900">{formatTime(travelTime).split(' ')[0]}</p>
                <p className="text-xs text-orange-600">{formatTime(travelTime).split(' ')[1] || 'min'}</p>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
