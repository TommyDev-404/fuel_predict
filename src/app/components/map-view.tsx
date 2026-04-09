import { MapPin, Navigation, Minus, Plus } from "lucide-react";
import { useState } from "react";

interface Location {
  lat: number;
  lng: number;
  name: string;
}

interface MapViewProps {
  currentLocation: Location;
  destination: Location | null;
}

export function MapView({ currentLocation, destination }: MapViewProps) {
  const [zoom, setZoom] = useState(13);

  // Calculate relative positions for markers (simplified)
  const getMarkerPosition = (loc: Location, refLoc: Location) => {
    const latDiff = (loc.lat - refLoc.lat) * 100;
    const lngDiff = (loc.lng - refLoc.lng) * 100;
    return { x: lngDiff, y: -latDiff };
  };

  const destPosition = destination 
    ? getMarkerPosition(destination, currentLocation)
    : null;

  return (
    <div className="h-[400px] relative rounded-lg overflow-hidden bg-gradient-to-br from-blue-50 to-green-50 shadow-md ">
      {/* Map Background Pattern */}
      <div className="absolute inset-0">
        <svg className="w-full h-full opacity-20">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#94a3b8" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Map Content */}
      <div 
        className="absolute inset-0 flex items-center justify-center"
        style={{
          transform: `scale(${1 + (zoom - 13) * 0.1})`,
          transition: 'transform 0.3s ease'
        }}
      >
        {/* Roads/Paths */}
        {destination && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <line
              x1="50%"
              y1="50%"
              x2={`calc(50% + ${destPosition!.x * 3}px)`}
              y2={`calc(50% + ${destPosition!.y * 3}px)`}
              stroke="#3B82F6"
              strokeWidth="4"
              strokeDasharray="8 4"
              className="opacity-70"
            />
          </svg>
        )}

        {/* Current Location Marker */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
          <div className="relative">
            {/* Pulsing circle effect */}
            <div className="absolute inset-0 -m-3">
              <div className="w-12 h-12 bg-blue-500 rounded-full opacity-20 animate-ping"></div>
            </div>
            {/* Main marker */}
            <div className="relative w-6 h-6 bg-blue-500 border-4 border-white rounded-full shadow-lg"></div>
            {/* Label */}
            <div className="absolute top-8 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white px-3 py-1 rounded-full shadow-md text-xs font-medium text-gray-700">
              You are here
            </div>
          </div>
        </div>

        {/* Destination Marker */}
        {destination && destPosition && (
          <div 
            className="absolute z-10"
            style={{
              left: `calc(50% + ${destPosition.x * 3}px)`,
              top: `calc(50% + ${destPosition.y * 3}px)`,
              transform: 'translate(-50%, -100%)'
            }}
          >
            <div className="relative">
              {/* Pin */}
              <div className="relative">
                <MapPin className="size-10 text-red-500 fill-red-500 drop-shadow-lg" />
              </div>
              {/* Label */}
              <div className="absolute top-12 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white px-3 py-1 rounded-full shadow-md text-xs font-medium text-gray-700 max-w-[150px] truncate">
                {destination.name}
              </div>
            </div>
          </div>
        )}

        {/* Area indicators */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Some buildings/landmarks */}
          <div className="absolute left-[30%] top-[30%] w-8 h-8 bg-gray-300 opacity-30 rounded"></div>
          <div className="absolute left-[70%] top-[25%] w-10 h-10 bg-gray-300 opacity-30 rounded"></div>
          <div className="absolute left-[60%] top-[70%] w-6 h-6 bg-gray-300 opacity-30 rounded"></div>
          <div className="absolute left-[25%] top-[65%] w-12 h-8 bg-green-400 opacity-20 rounded"></div>
        </div>
      </div>

      {/* Zoom Controls */}
      <div className="absolute bottom-4 right-4 z-20 flex flex-col gap-2">
        <button 
          onClick={() => setZoom(prev => Math.min(prev + 1, 18))}
          className="bg-white p-2 rounded-lg shadow-lg hover:bg-gray-50 transition-colors"
        >
          <Plus className="size-5 text-gray-700" />
        </button>
        <button 
          onClick={() => setZoom(prev => Math.max(prev - 1, 8))}
          className="bg-white p-2 rounded-lg shadow-lg hover:bg-gray-50 transition-colors"
        >
          <Minus className="size-5 text-gray-700" />
        </button>
      </div>

      {/* Recenter button */}
      <button className="absolute bottom-4 left-4 z-20 bg-white p-3 rounded-full shadow-lg hover:bg-gray-50 transition-colors">
        <Navigation className="size-5 text-gray-700" />
      </button>

      {/* Map Attribution */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10 text-[10px] text-gray-500 bg-white/80 px-2 py-1 rounded">
        Map Visualization
      </div>
    </div>
  );
}
