import { Outlet, useOutletContext } from "react-router";
import { Fuel } from "lucide-react";
import { BottomNav } from "./components/bottom-nav";
import { Toaster } from "./components/ui/sonner";
import { useState } from "react";
import { MotorcycleType } from "./components/motorcycle-selector";
import { Trip } from "./pages/history";

interface RootContext {
  fuelPrice: number;
  setFuelPrice: (price: number) => void;
  avgSpeed: number;
  setAvgSpeed: (speed: number) => void;
  trips: Trip[];
  setTrips: (trips: Trip[]) => void;
  currentMotorcycle: MotorcycleType | null;
  setCurrentMotorcycle: (motorcycle: MotorcycleType | null) => void;
  customMotorcycles: MotorcycleType[];
  addCustomMotorcycle: (motorcycle: MotorcycleType) => void;
  handleSaveTrip: (trip: Trip) => void;
  handleDeleteTrip: (id: string) => void;
}

export function Root() {
  const [fuelPrice, setFuelPrice] = useState(65);
  const [avgSpeed, setAvgSpeed] = useState(40);
  const [trips, setTrips] = useState<Trip[]>([]);
  const [currentMotorcycle, setCurrentMotorcycle] = useState<MotorcycleType | null>(null);
  const [customMotorcycles, setCustomMotorcycles] = useState<MotorcycleType[]>([]);

  const handleSaveTrip = (trip: Trip) => {
    setTrips([trip, ...trips]);
  };

  const handleDeleteTrip = (id: string) => {
    setTrips(trips.filter(trip => trip.id !== id));
  };

  const addCustomMotorcycle = (motorcycle: MotorcycleType) => {
    setCustomMotorcycles([...customMotorcycles, motorcycle]);
  };

  const context: RootContext = {
    fuelPrice,
    setFuelPrice,
    avgSpeed,
    setAvgSpeed,
    trips,
    setTrips,
    currentMotorcycle,
    setCurrentMotorcycle,
    customMotorcycles,
    addCustomMotorcycle,
    handleSaveTrip,
    handleDeleteTrip,
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col max-w-md mx-auto">
      <Toaster />
      
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-4 shadow-md sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <Fuel className="size-8" />
          <div>
            <h1 className="text-xl font-bold">FuelPredict AI</h1>
            <p className="text-xs text-blue-100">Smart Motorcycle Fuel Calculator</p>
          </div>
        </div>
      </header>

      {/* Page Content */}
      <main className="flex-1">
        <Outlet context={context} />
      </main>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  );
}

export function useRootContext() {
  return useOutletContext<RootContext>();
}