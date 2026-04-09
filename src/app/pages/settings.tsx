import { Settings, Fuel, Gauge, Info } from "lucide-react";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Slider } from "../components/ui/slider";
import { ScrollArea } from "../components/ui/scroll-area";
import { useRootContext } from "../root";

export function SettingsPage() {
  const { fuelPrice, setFuelPrice, avgSpeed, setAvgSpeed } = useRootContext();

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] pb-20">
      <div className="px-4 py-4 bg-white border-b border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <Settings className="size-6 text-blue-600" />
          Settings
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Customize your fuel predictions
        </p>
      </div>

      <ScrollArea className="flex-1 pb-16">
        <div className="p-4 space-y-4">
          {/* Fuel Price Setting */}
          <Card className="p-4 border-gray-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <Fuel className="size-6 text-green-700" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Fuel Price</h3>
                <p className="text-sm text-gray-500">Price per liter in Philippine pesos</p>
              </div>
            </div>

            <div className="space-y-3">
              <Label htmlFor="fuel-price">₱ Price per Liter</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₱</span>
                <Input
                  id="fuel-price"
                  type="number"
                  value={fuelPrice}
                  onChange={(e) => setFuelPrice(parseFloat(e.target.value) || 0)}
                  className="text-lg pl-8 border-gray-200"
                  min="0"
                  step="0.5"
                />
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-start gap-2">
                <Info className="size-4 text-blue-600 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-blue-800">
                  Current average fuel price in Manila: ₱65.00/L
                </p>
              </div>
            </div>
          </Card>

          {/* Average Speed Setting */}
          <Card className="p-4 border-gray-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Gauge className="size-6 text-purple-700" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Average Speed</h3>
                <p className="text-sm text-gray-500">Expected travel speed for calculations</p>
              </div>
            </div>

            <div className="space-y-3">
              <Label className="flex items-center justify-between">
                <span>Speed: {avgSpeed} km/h</span>
              </Label>
              <Slider
                value={[avgSpeed]}
                onValueChange={(value) => setAvgSpeed(value[0])}
                min={20}
                max={80}
                step={5}
                className="w-full"
              />
              <div className="grid grid-cols-3 gap-2 text-xs text-gray-500">
                <div className="text-left">
                  <p className="font-medium">20 km/h</p>
                  <p>Heavy traffic</p>
                </div>
                <div className="text-center">
                  <p className="font-medium">40-50 km/h</p>
                  <p>Normal city</p>
                </div>
                <div className="text-right">
                  <p className="font-medium">80 km/h</p>
                  <p>Highway</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Calculation Info */}
          <Card className="p-4 bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200 ">
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Info className="size-5 text-blue-600" />
              How Calculations Work
            </h3>
            <div className="space-y-2 text-sm text-gray-700">
              <p className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span><strong>Fuel Consumption:</strong> Distance ÷ Average km/L of your motorcycle</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span><strong>Total Cost:</strong> Fuel Needed × Fuel Price</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span><strong>Travel Time:</strong> Distance ÷ Average Speed</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span><strong>Distance:</strong> Calculated using GPS coordinates</span>
              </p>
            </div>
          </Card>

          {/* App Info */}
          <Card className="p-4 border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-2">About FuelPredict AI</h3>
            <div className="space-y-1 text-sm text-gray-600">
              <p>Version 1.0.0</p>
              <p>© 2026 FuelPredict AI</p>
              <p className="pt-2 text-xs">
                Predictions are estimates based on average conditions and may vary depending on traffic, weather, and riding style.
              </p>
            </div>
          </Card>
        </div>
      </ScrollArea>
    </div>
  );
}