import { Bike, Plus } from "lucide-react";
import { Card } from "./ui/card";

interface MotorcycleType {
  id: string;
  name: string;
  cc: string;
  avgConsumption: number; // km per liter
  isCustom?: boolean;
}

const motorcycleTypes: MotorcycleType[] = [
  { id: "1", name: "Honda Click", cc: "110cc", avgConsumption: 45 },
  { id: "2", name: "Yamaha NMAX", cc: "125cc", avgConsumption: 42 },
  { id: "3", name: "Honda PCX", cc: "150cc", avgConsumption: 40 },
  { id: "4", name: "Kawasaki Ninja", cc: "250cc", avgConsumption: 30 },
  { id: "5", name: "Generic 110cc", cc: "110cc", avgConsumption: 44 },
  { id: "6", name: "Generic 125cc", cc: "125cc", avgConsumption: 40 },
];

interface MotorcycleSelectorProps {
  selectedMotorcycle: MotorcycleType | null;
  onSelect: (motorcycle: MotorcycleType) => void;
  onAddCustom: () => void;
  customMotorcycles?: MotorcycleType[];
}

export function MotorcycleSelector({ selectedMotorcycle, onSelect, onAddCustom, customMotorcycles = [] }: MotorcycleSelectorProps) {
  const allMotorcycles = [...motorcycleTypes, ...customMotorcycles];
  
  return (
    <div className="px-4 py-3 bg-white border-b border-gray-200">
      <p className="text-sm text-gray-600 mb-2">Select your motorcycle</p>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {allMotorcycles.map((moto) => (
          <Card
            key={moto.id}
            onClick={() => onSelect(moto)}
            className={`flex-shrink-0 px-4 py-3 cursor-pointer transition-all border-2 ${
              selectedMotorcycle?.id === moto.id
                ? "border-blue-500 bg-blue-50"
                : "border-gray-200 bg-white hover:border-blue-300"
            }`}
          >
            <div className="flex items-center gap-2 min-w-[140px]">
              <Bike className={`size-5 ${selectedMotorcycle?.id === moto.id ? "text-blue-600" : "text-gray-600"}`} />
              <div>
                <p className={`text-sm font-medium ${selectedMotorcycle?.id === moto.id ? "text-blue-700" : "text-gray-900"}`}>
                  {moto.name}
                </p>
                <p className="text-xs text-gray-500">{moto.cc} {moto.isCustom && "• Custom"}</p>
              </div>
            </div>
          </Card>
        ))}
        
        {/* Add Custom Motorcycle Card */}
        <Card
          onClick={onAddCustom}
          className="flex-shrink-0 px-4 py-3 cursor-pointer transition-all border-2 border-dashed border-gray-300 bg-gray-50 hover:border-blue-400 hover:bg-blue-50"
        >
          <div className="flex items-center gap-2 min-w-[140px]">
            <Plus className="size-5 text-gray-600" />
            <div>
              <p className="text-sm font-medium text-gray-700">
                Add Custom
              </p>
              <p className="text-xs text-gray-500">Your bike</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

export type { MotorcycleType };
export { motorcycleTypes };