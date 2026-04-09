import { TrendingDown, TrendingUp, Bike, Info } from "lucide-react";
import { Card } from "../components/ui/card";
import { motorcycleTypes, MotorcycleType } from "../components/motorcycle-selector";
import { ScrollArea } from "../components/ui/scroll-area";
import { useState } from "react";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { useRootContext } from "../root";

export function ComparePage() {
  const { fuelPrice, currentMotorcycle } = useRootContext();
  const [distance, setDistance] = useState(20);

  const calculateForMotorcycle = (moto: MotorcycleType) => {
    const fuelNeeded = distance / moto.avgConsumption;
    const cost = fuelNeeded * fuelPrice;
    return { fuelNeeded, cost };
  };

  const comparisons = motorcycleTypes.map((moto) => {
    const { fuelNeeded, cost } = calculateForMotorcycle(moto);
    const currentCalc = currentMotorcycle ? calculateForMotorcycle(currentMotorcycle) : null;
    const savings = currentCalc ? currentCalc.cost - cost : 0;
    
    return {
      motorcycle: moto,
      fuelNeeded,
      cost,
      savings,
      isCurrent: currentMotorcycle?.id === moto.id,
    };
  });

  // Sort by cost (lowest first)
  comparisons.sort((a, b) => a.cost - b.cost);

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] pb-2">
      <div className="px-4 py-4 bg-white border-b border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <TrendingDown className="size-6 text-blue-600" />
          Compare Motorcycles
        </h2>
        <p className="text-sm text-gray-500 mt-1 mb-4">
          See which motorcycle saves you the most fuel
        </p>

        {/* Distance Input */}
        <div className="space-y-2">
          <Label htmlFor="compare-distance">Trip Distance (km)</Label>
          <Input
            id="compare-distance"
            type="number"
            value={distance}
            onChange={(e) => setDistance(parseFloat(e.target.value) || 0)}
            className="text-lg border-gray-200"
            min="1"
            step="1"
          />
        </div>

        {/* Info Banner */}
        <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-start gap-2">
          <Info className="size-4 text-blue-600 mt-0.5 flex-shrink-0" />
          <p className="text-xs text-blue-800">
            Fuel price: ₱{fuelPrice}/L • Comparing {comparisons.length} motorcycles
          </p>
        </div>
      </div>

      <ScrollArea className="max-h-screen overflow-y-auto">
        <div className="p-4 space-y-3">
          {comparisons.map((comp, index) => (
            <Card
              key={comp.motorcycle.id}
              className={`p-4 ${comp.isCurrent ? "border-blue-500 bg-blue-50" : "border-gray-200"}`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-lg ${
                    index === 0 ? "bg-green-100" : 
                    index === comparisons.length - 1 ? "bg-red-100" : "bg-gray-100"
                  }`}>
                    <Bike className={`size-6 ${
                      index === 0 ? "text-green-600" :
                      index === comparisons.length - 1 ? "text-red-600" : "text-gray-600"
                    }`} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{comp.motorcycle.name}</h4>
                    <p className="text-xs text-gray-500">
                      {comp.motorcycle.cc} • {comp.motorcycle.avgConsumption} km/L avg
                    </p>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  {comp.isCurrent && (
                    <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded text-center">
                      Current
                    </span>
                  )}
                  {index === 0 && !comp.isCurrent && (
                    <span className="text-xs bg-green-600 text-white px-2 py-1 rounded text-center">
                      Most Efficient
                    </span>
                  )}
                  {index === comparisons.length - 1 && (
                    <span className="text-xs bg-red-600 text-white px-2 py-1 rounded text-center">
                      Least Efficient
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-3">
                <div className="bg-blue-50 rounded-lg p-3">
                  <p className="text-xs text-blue-600 mb-1">Fuel Needed</p>
                  <p className="text-lg font-bold text-blue-900">{comp.fuelNeeded.toFixed(2)}</p>
                  <p className="text-xs text-blue-600">liters</p>
                </div>
                <div className="bg-green-50 rounded-lg p-3">
                  <p className="text-xs text-green-600 mb-1">Total Cost</p>
                  <p className="text-lg font-bold text-green-900">₱{comp.cost.toFixed(0)}</p>
                  <p className="text-xs text-green-600">pesos</p>
                </div>
                <div className="bg-purple-50 rounded-lg p-3">
                  <p className="text-xs text-purple-600 mb-1">vs Current</p>
                  {comp.isCurrent ? (
                    <p className="text-lg font-bold text-purple-900">-</p>
                  ) : comp.savings > 0 ? (
                    <>
                      <p className="text-lg font-bold text-green-900 flex items-center gap-1">
                        <TrendingDown className="size-4" />
                        ₱{comp.savings.toFixed(0)}
                      </p>
                      <p className="text-xs text-green-600">save</p>
                    </>
                  ) : (
                    <>
                      <p className="text-lg font-bold text-red-900 flex items-center gap-1">
                        <TrendingUp className="size-4" />
                        ₱{Math.abs(comp.savings).toFixed(0)}
                      </p>
                      <p className="text-xs text-red-600">more</p>
                    </>
                  )}
                </div>
              </div>

              {/* Efficiency bar */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs text-gray-500">Fuel Efficiency</span>
                  <span className="text-xs font-medium text-gray-700">{comp.motorcycle.avgConsumption} km/L</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      index === 0 ? "bg-green-500" :
                      index === 1 ? "bg-blue-500" :
                      index === 2 ? "bg-yellow-500" : "bg-orange-500"
                    }`}
                    style={{
                      width: `${((comp.motorcycle.avgConsumption / Math.max(...motorcycleTypes.map(m => m.avgConsumption))) * 100)}%`
                    }}
                  />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}