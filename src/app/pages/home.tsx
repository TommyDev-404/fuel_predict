import { useState, useEffect } from "react";
import { MotorcycleSelector, MotorcycleType } from "../components/motorcycle-selector";
import { DestinationSearch } from "../components/destination-search";
import { MapView } from "../components/map-view";
import { PredictionBottomSheet } from "../components/prediction-bottom-sheet";
import { CustomMotorcycleDialog } from "../components/custom-motorcycle-dialog";
import { RouteOption } from "../components/route-options";
import { Button } from "../components/ui/button";
import { TrendingUp } from "lucide-react";
import { toast } from "sonner";
import { useRootContext } from "../root";

interface Location {
  lat: number;
  lng: number;
  name: string;
}

export function HomePage() {
  const { fuelPrice, avgSpeed, handleSaveTrip, currentMotorcycle, setCurrentMotorcycle, customMotorcycles, addCustomMotorcycle } = useRootContext();
  const [selectedMotorcycle, setSelectedMotorcycle] = useState<MotorcycleType | null>(currentMotorcycle);
  const [showCustomDialog, setShowCustomDialog] = useState(false);
  const [showPredictionModal, setShowPredictionModal] = useState(false);
  
  const [currentLocation] = useState<Location>({
    lat: 14.5995,
    lng: 120.9842,
    name: "Your Location"
  });
  const [destination, setDestination] = useState<Location | null>(null);

  const [fuelPrediction, setFuelPrediction] = useState({
    fuelConsumption: null as number | null,
    fuelCost: null as number | null,
    distance: null as number | null,
    travelTime: null as number | null,
  });

  // Calculate distance using Haversine formula
  const calculateDistance = (loc1: Location, loc2: Location): number => {
    const R = 6371; // Earth's radius in km
    const dLat = ((loc2.lat - loc1.lat) * Math.PI) / 180;
    const dLng = ((loc2.lng - loc1.lng) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((loc1.lat * Math.PI) / 180) *
        Math.cos((loc2.lat * Math.PI) / 180) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  // Calculate predictions when motorcycle or destination changes
  useEffect(() => {
    if (selectedMotorcycle && destination) {
      const distance = calculateDistance(currentLocation, destination);
      const fuelConsumption = distance / selectedMotorcycle.avgConsumption;
      const fuelCost = fuelConsumption * fuelPrice;
      const travelTime = Math.round((distance / avgSpeed) * 60);

      setFuelPrediction({
        fuelConsumption,
        fuelCost,
        distance,
        travelTime,
      });

      // Auto-open modal when predictions are ready
      setShowPredictionModal(true);
    } else {
      setFuelPrediction({
        fuelConsumption: null,
        fuelCost: null,
        distance: null,
        travelTime: null,
      });
      setShowPredictionModal(false);
    }
  }, [selectedMotorcycle, destination, currentLocation, fuelPrice, avgSpeed]);

  const handleSelectDestination = (location: Location) => {
    setDestination(location);
  };

  const handleSelectMotorcycle = (motorcycle: MotorcycleType) => {
    setSelectedMotorcycle(motorcycle);
    setCurrentMotorcycle(motorcycle);
  };

  const handleAddCustomMotorcycle = (customMoto: { name: string; cc: string; avgConsumption: number }) => {
    const newMotorcycle: MotorcycleType = {
      id: `custom-${Date.now()}`,
      name: customMoto.name,
      cc: customMoto.cc,
      avgConsumption: customMoto.avgConsumption,
      isCustom: true,
    };
    
    addCustomMotorcycle(newMotorcycle);
    setSelectedMotorcycle(newMotorcycle);
    setCurrentMotorcycle(newMotorcycle);
    toast.success(`${newMotorcycle.name} added successfully!`);
  };

  const handleSaveTripLocal = () => {
    if (!destination || !selectedMotorcycle || !fuelPrediction.distance) return;

    const newTrip = {
      id: Date.now().toString(),
      destination: destination.name,
      distance: fuelPrediction.distance,
      fuelUsed: fuelPrediction.fuelConsumption!,
      cost: fuelPrediction.fuelCost!,
      date: new Date().toLocaleDateString(),
      motorcycle: selectedMotorcycle.name,
    };

    handleSaveTrip(newTrip);
    toast.success("Trip saved to history!");
  };

  const handleSelectRoute = (route: RouteOption) => {
    toast.success(`${route.name} selected`);
    if (selectedMotorcycle && destination) {
      setFuelPrediction({
        fuelConsumption: route.fuelConsumption,
        fuelCost: route.cost,
        distance: route.distance,
        travelTime: Math.round(route.duration * 60),
      });
    }
  };

  const handleShareTrip = () => {
    if (!destination || !fuelPrediction.distance) {
      toast.error("Please select a destination first");
      return;
    }

    const shareText = `🏍️ Trip to ${destination.name}\n📍 Distance: ${fuelPrediction.distance.toFixed(1)} km\n⛽ Fuel needed: ${fuelPrediction.fuelConsumption?.toFixed(2)} L\n💰 Estimated cost: ₱${fuelPrediction.fuelCost?.toFixed(0)}\n\nCalculated with FuelPredict AI`;
    
    if (navigator.share) {
      navigator.share({
        title: 'My Trip Plan',
        text: shareText,
      }).catch(() => {
        navigator.clipboard.writeText(shareText);
        toast.success("Trip details copied to clipboard!");
      });
    } else {
      navigator.clipboard.writeText(shareText);
      toast.success("Trip details copied to clipboard!");
    }
  };

  return (
    <>
      <div className="flex flex-col pb-20">
        {/* Destination Search */}
        <DestinationSearch 
          onSelectDestination={handleSelectDestination}
          currentDestination={destination}
        />

        {/* Motorcycle Selector */}
        <MotorcycleSelector 
          selectedMotorcycle={selectedMotorcycle}
          onSelect={handleSelectMotorcycle}
          onAddCustom={() => setShowCustomDialog(true)}
          customMotorcycles={customMotorcycles}
        />

        {/* Map View */}
        <div className="px-4 py-4 bg-gray-50 flex-1 ">
          <MapView 
            currentLocation={currentLocation}
            destination={destination}
          />
        </div>

        {/* Show Results Button - Only show when predictions exist but modal is closed */}
        {fuelPrediction.distance && !showPredictionModal && (
          <div className="px-4 py-4 bg-white border-t border-gray-200 bottom-16">
            <Button
              onClick={() => setShowPredictionModal(true)}
              className="w-full h-14 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg flex items-center justify-center gap-2"
            >
              <TrendingUp className="size-5" />
              <span className="text-lg font-semibold">View Trip Results</span>
            </Button>
          </div>
        )}

        {/* Info Footer */}
        <div className="px-4 py-3 bg-white border-t border-gray-200">
          <p className="text-xs text-center text-gray-500">
            Select motorcycle and destination to predict fuel costs • ₱{fuelPrice}/L
          </p>
        </div>
      </div>

      {/* Custom Motorcycle Dialog */}
      <CustomMotorcycleDialog
        open={showCustomDialog}
        onOpenChange={setShowCustomDialog}
        onSubmit={handleAddCustomMotorcycle}
      />

      {/* Prediction Bottom Sheet */}
      <PredictionBottomSheet
        open={showPredictionModal}
        onClose={() => setShowPredictionModal(false)}
        fuelConsumption={fuelPrediction.fuelConsumption}
        fuelCost={fuelPrediction.fuelCost}
        distance={fuelPrediction.distance}
        travelTime={fuelPrediction.travelTime}
        destinationName={destination?.name || ""}
        motorcycleName={selectedMotorcycle?.name || ""}
        fuelPrice={fuelPrice}
        avgSpeed={avgSpeed}
        avgConsumption={selectedMotorcycle?.avgConsumption || 40}
        onSaveTrip={handleSaveTripLocal}
        onShareTrip={handleShareTrip}
        onSelectRoute={handleSelectRoute}
      />
    </>
  );
}