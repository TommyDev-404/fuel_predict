import { History, MapPin, Clock, Trash2, Calendar } from "lucide-react";
import { Card } from "../components/ui/card";
import { ScrollArea } from "../components/ui/scroll-area";
import { useRootContext } from "../root";
import { toast } from "sonner";

interface Trip {
  id: string;
  destination: string;
  distance: number;
  fuelUsed: number;
  cost: number;
  date: string;
  motorcycle: string;
}

export function HistoryPage() {
  const { trips, handleDeleteTrip } = useRootContext();

  const onDeleteTrip = (id: string) => {
    handleDeleteTrip(id);
    toast.success("Trip deleted");
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] pb-20">
      <div className="px-4 py-4 bg-white border-b border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <History className="size-6 text-blue-600" />
          Trip History
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          {trips.length} {trips.length === 1 ? 'trip' : 'trips'} saved
        </p>
      </div>

      <ScrollArea className="flex-1">
        {trips.length === 0 ? (
          <div className="text-center py-20 px-4">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <History className="size-10 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No trips yet</h3>
            <p className="text-gray-500 max-w-xs mx-auto">
              Your saved trips will appear here. Start planning your first trip!
            </p>
          </div>
        ) : (
          <div className="p-4 space-y-3">
            {trips.map((trip) => (
              <Card
                key={trip.id}
                className="p-4 hover:border-blue-300 transition-colors group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="size-4 text-blue-600" />
                      <h4 className="font-semibold text-gray-900">{trip.destination}</h4>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                      <Calendar className="size-3" />
                      <span>{trip.date}</span>
                      <span>•</span>
                      <span>{trip.motorcycle}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => onDeleteTrip(trip.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 className="size-4 text-red-500" />
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-blue-50 rounded-lg p-3">
                    <p className="text-xs text-blue-600 mb-1">Distance</p>
                    <p className="text-lg font-bold text-blue-900">{trip.distance.toFixed(1)}</p>
                    <p className="text-xs text-blue-600">km</p>
                  </div>
                  <div className="bg-green-50 rounded-lg p-3">
                    <p className="text-xs text-green-600 mb-1">Fuel Used</p>
                    <p className="text-lg font-bold text-green-900">{trip.fuelUsed.toFixed(2)}</p>
                    <p className="text-xs text-green-600">liters</p>
                  </div>
                  <div className="bg-purple-50 rounded-lg p-3">
                    <p className="text-xs text-purple-600 mb-1">Cost</p>
                    <p className="text-lg font-bold text-purple-900">₱{trip.cost.toFixed(0)}</p>
                    <p className="text-xs text-purple-600">pesos</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </ScrollArea>
    </div>
  );
}

export type { Trip };