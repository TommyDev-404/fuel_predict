import { Lightbulb, TrendingDown, Wrench, MapPin, Zap } from "lucide-react";
import { Card } from "../components/ui/card";
import { ScrollArea } from "../components/ui/scroll-area";
import { Badge } from "../components/ui/badge";
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

interface FuelTip {
  id: string;
  title: string;
  description: string;
  category: "driving" | "maintenance" | "planning";
  savingsPotential: string;
  icon: any;
}

const fuelTips: FuelTip[] = [
  {
    id: "1",
    title: "Maintain Steady Speed",
    description: "Avoid rapid acceleration and braking. Maintaining a steady speed of 40-60 km/h can improve fuel efficiency by up to 20%.",
    category: "driving",
    savingsPotential: "Up to 20%",
    icon: Zap,
  },
  {
    id: "2",
    title: "Regular Maintenance",
    description: "Keep your engine well-tuned, change oil regularly, and replace air filters. A well-maintained motorcycle can be 10-15% more fuel efficient.",
    category: "maintenance",
    savingsPotential: "10-15%",
    icon: Wrench,
  },
  {
    id: "3",
    title: "Check Tire Pressure",
    description: "Properly inflated tires reduce rolling resistance. Under-inflated tires can decrease fuel economy by 3-5%.",
    category: "maintenance",
    savingsPotential: "3-5%",
    icon: Wrench,
  },
  {
    id: "4",
    title: "Avoid Idling",
    description: "Turn off your engine when stopped for more than 60 seconds. Idling wastes fuel and produces unnecessary emissions.",
    category: "driving",
    savingsPotential: "5-10%",
    icon: Zap,
  },
  {
    id: "5",
    title: "Plan Your Route",
    description: "Use apps to avoid traffic and find the most efficient route. This can save both time and fuel.",
    category: "planning",
    savingsPotential: "10-20%",
    icon: MapPin,
  },
  {
    id: "6",
    title: "Reduce Weight",
    description: "Remove unnecessary items from your motorcycle. Extra weight reduces fuel efficiency.",
    category: "maintenance",
    savingsPotential: "1-2%",
    icon: Wrench,
  },
  {
    id: "7",
    title: "Use Premium Fuel Wisely",
    description: "Unless required by your motorcycle, premium fuel may not improve performance or efficiency.",
    category: "planning",
    savingsPotential: "Save ₱3-5/L",
    icon: MapPin,
  },
  {
    id: "8",
    title: "Avoid Rush Hour",
    description: "Travel during off-peak hours to avoid stop-and-go traffic, which significantly reduces fuel efficiency.",
    category: "planning",
    savingsPotential: "15-25%",
    icon: MapPin,
  },
  {
    id: "9",
    title: "Smooth Acceleration",
    description: "Accelerate gradually and smoothly. Aggressive acceleration can increase fuel consumption by up to 40%.",
    category: "driving",
    savingsPotential: "Up to 40%",
    icon: Zap,
  },
  {
    id: "10",
    title: "Coast When Possible",
    description: "Use engine braking and coast to stops instead of using brakes suddenly. This saves fuel and reduces brake wear.",
    category: "driving",
    savingsPotential: "5-10%",
    icon: Zap,
  },
];

export function TipsPage() {
  const [selectedCategory, setSelectedCategory] = useState<"all" | "driving" | "maintenance" | "planning">("all");

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      driving: "bg-blue-100 text-blue-700 border-blue-200",
      maintenance: "bg-green-100 text-green-700 border-green-200",
      planning: "bg-purple-100 text-purple-700 border-purple-200",
    };
    return colors[category] || "bg-gray-100 text-gray-700";
  };

  const filteredTips = selectedCategory === "all" 
    ? fuelTips 
    : fuelTips.filter(tip => tip.category === selectedCategory);

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] pb-20">
      <div className="px-4 py-4 bg-gradient-to-r from-yellow-50 to-orange-50 border-b border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <Lightbulb className="size-6 text-yellow-600" />
          Fuel Saving Tips
        </h2>
        <p className="text-sm text-gray-600 mt-1">
          {filteredTips.length} tips to maximize your fuel efficiency
        </p>
      </div>

      {/* Category Filter */}
      <Tabs value={selectedCategory} onValueChange={(v) => setSelectedCategory(v as any)} className="w-full">
        <div className="px-4 py-3 bg-white border-b border-gray-200"  >
          <TabsList className="w-full grid grid-cols-4 bg-gray-40">
            <TabsTrigger  className={`${selectedCategory === 'all' ? 'bg-blue-500 text-white' : ''}`} value="all">All</TabsTrigger>
            <TabsTrigger className={`${selectedCategory === 'driving' ? 'bg-blue-500 text-white' : ''}`} value="driving">Driving</TabsTrigger>
            <TabsTrigger  className={`${selectedCategory === 'maintenance' ? 'bg-blue-500 text-white' : ''}`} value="maintenance">Maintain</TabsTrigger>
            <TabsTrigger className={`${selectedCategory === 'planning' ? 'bg-blue-500 text-white' : ''}`} value="planning">Planning</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value={selectedCategory} className="mt-0 ">
          <ScrollArea className="h-[calc(100vh-280px)] pb-10">
            <div className="p-4 space-y-3">
              {filteredTips.map((tip) => {
                const Icon = tip.icon;
                return (
                  <Card key={tip.id} className="p-4 hover:border-blue-300 transition-colors border-gray-200">
                    <div className="flex items-start gap-3 mb-3">
                      <div className={`p-2 rounded-lg ${
                        tip.category === "driving" ? "bg-blue-100" :
                        tip.category === "maintenance" ? "bg-green-100" : "bg-purple-100"
                      }`}>
                        <Icon className={`size-5 ${
                          tip.category === "driving" ? "text-blue-600" :
                          tip.category === "maintenance" ? "text-green-600" : "text-purple-600"
                        }`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-semibold text-gray-900">{tip.title}</h4>
                          <Badge className={getCategoryColor(tip.category)}>
                            {tip.category}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{tip.description}</p>
                        <div className="flex items-center gap-2">
                          <div className="bg-green-100 border border-green-200 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
                            <TrendingDown className="size-4 text-green-700" />
                            <span className="text-sm font-semibold text-green-700">{tip.savingsPotential}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </ScrollArea>
        </TabsContent>
      </Tabs>
    </div>
  );
}
