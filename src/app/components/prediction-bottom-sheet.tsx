import { X, Share2, BookmarkPlus, MapPin, Navigation, TrendingUp, Clock, Fuel, DollarSign } from "lucide-react";
import { Button } from "./ui/button";
import { RouteOptions, RouteOption } from "./route-options";
import { motion, AnimatePresence } from "motion/react";
import { useEffect } from "react";
import { createPortal } from "react-dom";

interface PredictionBottomSheetProps {
  open: boolean;
  onClose: () => void;
  fuelConsumption: number | null;
  fuelCost: number | null;
  distance: number | null;
  travelTime: number | null;
  destinationName: string;
  motorcycleName: string;
  fuelPrice: number;
  avgSpeed: number;
  avgConsumption: number;
  onSaveTrip: () => void;
  onShareTrip: () => void;
  onSelectRoute: (route: RouteOption) => void;
}

export function PredictionBottomSheet({
  open,
  onClose,
  fuelConsumption,
  fuelCost,
  distance,
  travelTime,
  destinationName,
  motorcycleName,
  fuelPrice,
  avgSpeed,
  avgConsumption,
  onSaveTrip,
  onShareTrip,
  onSelectRoute,
}: PredictionBottomSheetProps) {
  // Prevent body scroll when modal is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [open]);

  if (!distance || !fuelConsumption || !fuelCost || !travelTime) return null;

  const modalContent = (
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-[100] backdrop-blur-sm"
          />

          {/* Bottom Sheet - Constrained to mobile width */}
          <div className="fixed inset-0 z-[100] flex items-end justify-center pointer-events-none">
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="w-full max-w-md pointer-events-auto"
              style={{ height: "85vh" }}
            >
              <div className="bg-white rounded-t-3xl shadow-2xl h-full flex flex-col overflow-hidden">
                {/* Handle Bar */}
                <div className="flex items-center justify-center pt-3 pb-2">
                  <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
                </div>

                {/* Header */}
                <div className="px-6 py-4 border-b border-gray-200">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-1">Trip Summary</h3>
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin className="size-4" />
                        <p className="text-sm font-medium">{destinationName}</p>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">via {motorcycleName}</p>
                    </div>
                    <button
                      onClick={onClose}
                      className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                      <X className="size-5 text-gray-500" />
                    </button>
                  </div>
                </div>

                {/* Content - Scrollable */}
                <div className="flex-1 overflow-y-auto">
                  <div className="px-6 py-6 space-y-6">
                    {/* Main Stats - 2x2 Grid */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-5 border border-blue-200">
                        <div className="flex items-center gap-2 mb-2">
                          <Navigation className="size-5 text-blue-600" />
                          <p className="text-sm text-blue-700 font-medium">Distance</p>
                        </div>
                        <p className="text-3xl font-bold text-blue-900">{distance.toFixed(1)}</p>
                        <p className="text-sm text-blue-600">kilometers</p>
                      </div>

                      <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-5 border border-purple-200">
                        <div className="flex items-center gap-2 mb-2">
                          <Clock className="size-5 text-purple-600" />
                          <p className="text-sm text-purple-700 font-medium">Time</p>
                        </div>
                        <p className="text-3xl font-bold text-purple-900">{travelTime}</p>
                        <p className="text-sm text-purple-600">minutes</p>
                      </div>

                      <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-5 border border-green-200">
                        <div className="flex items-center gap-2 mb-2">
                          <Fuel className="size-5 text-green-600" />
                          <p className="text-sm text-green-700 font-medium">Fuel Needed</p>
                        </div>
                        <p className="text-3xl font-bold text-green-900">{fuelConsumption.toFixed(2)}</p>
                        <p className="text-sm text-green-600">liters</p>
                      </div>

                      <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-5 border border-orange-200">
                        <div className="flex items-center gap-2 mb-2">
                          <DollarSign className="size-5 text-orange-600" />
                          <p className="text-sm text-orange-700 font-medium">Total Cost</p>
                        </div>
                        <p className="text-3xl font-bold text-orange-900">₱{fuelCost.toFixed(0)}</p>
                        <p className="text-sm text-orange-600">pesos</p>
                      </div>
                    </div>

                    {/* Route Options */}
                    <div>
                      <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                        <TrendingUp className="size-4" />
                        Alternative Routes
                      </h4>
                      <RouteOptions
                        distance={distance}
                        avgConsumption={avgConsumption}
                        fuelPrice={fuelPrice}
                        avgSpeed={avgSpeed}
                        onSelectRoute={onSelectRoute}
                      />
                    </div>

                    {/* Info Footer */}
                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                      <p className="text-xs text-blue-800">
                        <strong>Note:</strong> Predictions are estimates based on average conditions. Actual consumption may vary based on traffic, weather, and riding style.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons - Fixed at Bottom */}
                <div className="px-6 py-4 bg-white border-t border-gray-200 space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      onClick={onSaveTrip}
                      variant="outline"
                      className="flex items-center justify-center gap-2 h-12 border-gray-200"
                    >
                      <BookmarkPlus className="size-5" />
                      Save Trip
                    </Button>
                    <Button
                      onClick={onShareTrip}
                      className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 h-12 text-white"
                    >
                      <Share2 className="size-5" />
                      Share
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );

  return createPortal(modalContent, document.body);
}
