import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import { Bike } from "lucide-react";

interface CustomMotorcycleDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (motorcycle: { name: string; cc: string; avgConsumption: number }) => void;
}

export function CustomMotorcycleDialog({ open, onOpenChange, onSubmit }: CustomMotorcycleDialogProps) {
  const [name, setName] = useState("");
  const [cc, setCc] = useState("");
  const [avgConsumption, setAvgConsumption] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !cc || !avgConsumption) {
      return;
    }

    onSubmit({
      name,
      cc,
      avgConsumption: parseFloat(avgConsumption),
    });

    // Reset form
    setName("");
    setCc("");
    setAvgConsumption("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md w-[95%] max-w-md mx-auto bg-white border-gray-200">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Bike className="size-5 text-blue-600" />
            Add Custom Motorcycle
          </DialogTitle>
          <DialogDescription>
            Enter your motorcycle details to get accurate fuel predictions
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="moto-name">Motorcycle Name</Label>
            <Input
              id="moto-name"
              placeholder="e.g., Honda Beat"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="border-gray-200"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="moto-cc">Engine Size</Label>
            <Input
              id="moto-cc"
              placeholder="e.g., 110cc"
              value={cc}
              onChange={(e) => setCc(e.target.value)}
              required
              className="border-gray-200"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="moto-consumption">Average Fuel Consumption (km/L)</Label>
            <Input
              id="moto-consumption"
              type="number"
              placeholder="e.g., 45"
              value={avgConsumption}
              onChange={(e) => setAvgConsumption(e.target.value)}
              step="0.1"
              min="1"
              required
              className="border-gray-200"
            />
            <p className="text-xs text-gray-500">
              Check your motorcycle's manual or ask your mechanic
            </p>
          </div>

          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className=" border-gray-400 text-stone-700">
              Cancel
            </Button>
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
              Add Motorcycle
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}