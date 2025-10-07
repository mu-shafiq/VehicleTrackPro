
"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { EmergencyAlert } from "@/lib/types";
import { drivers, vehicles } from "@/lib/placeholder-data";

type CreateAlertDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (alert: Omit<EmergencyAlert, 'id' | 'timestamp' | 'status'>) => void;
};

export function CreateAlertDialog({
  open,
  onOpenChange,
  onCreate,
}: CreateAlertDialogProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [vehicleId, setVehicleId] = useState("");
  const [driverId, setDriverId] = useState("");
  const [location, setLocation] = useState({ lat: "", lng: "" });
  const [details, setDetails] = useState("");
  const [priority, setPriority] = useState<"high" | "medium" | "low" | undefined>();

  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!vehicleId || !driverId || !location.lat || !location.lng || !details) {
        toast({
            variant: "destructive",
            title: "Missing Fields",
            description: "Please fill out all required fields.",
        });
        return;
    }
    
    setIsLoading(true);
    try {
      // In a real app, you'd likely use a Firestore call here
      // await addDoc(collection(db, "emergencyAlerts"), newAlert);
      
      const newAlert = {
        vehicleId,
        driverId,
        location: { lat: parseFloat(location.lat), lng: parseFloat(location.lng) },
        details,
        priority,
      };

      onCreate(newAlert);
      
      toast({
        title: "Alert Created",
        description: `Emergency alert for ${vehicleId} has been logged.`,
      });
      onOpenChange(false);
      // Reset form
      setVehicleId("");
      setDriverId("");
      setLocation({ lat: "", lng: "" });
      setDetails("");
      setPriority(undefined);

    } catch (error) {
      console.error("Failed to create alert:", error);
      toast({
        variant: "destructive",
        title: "Creation Failed",
        description: "Could not create the emergency alert.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create Manual Emergency Alert</DialogTitle>
          <DialogDescription>
            Log a new emergency alert. This will be immediately visible to all dispatchers.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="vehicleId">Vehicle ID</Label>
                <Select value={vehicleId} onValueChange={setVehicleId}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a vehicle" />
                    </SelectTrigger>
                    <SelectContent>
                        {vehicles.map(v => <SelectItem key={v.id} value={v.id}>{v.make} {v.model} ({v.id})</SelectItem>)}
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-2">
                <Label htmlFor="driverId">Driver ID</Label>
                <Select value={driverId} onValueChange={setDriverId}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a driver" />
                    </SelectTrigger>
                    <SelectContent>
                        {drivers.map(d => <SelectItem key={d.id} value={d.id}>{d.legalName} ({d.id})</SelectItem>)}
                    </SelectContent>
                </Select>
            </div>
             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="lat">Latitude</Label>
                    <Input id="lat" value={location.lat} onChange={e => setLocation({...location, lat: e.target.value})} placeholder="e.g., 40.7128" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="lng">Longitude</Label>
                    <Input id="lng" value={location.lng} onChange={e => setLocation({...location, lng: e.target.value})} placeholder="e.g., -74.0060" />
                </div>
            </div>
            <div className="space-y-2">
                <Label htmlFor="details">Alert Details</Label>
                <Textarea id="details" value={details} onChange={e => setDetails(e.target.value)} placeholder="Describe the situation..." />
            </div>
             <div className="space-y-2">
                <Label htmlFor="priority">Initial Priority (Optional)</Label>
                <Select value={priority} onValueChange={(v) => setPriority(v as any)}>
                    <SelectTrigger>
                        <SelectValue placeholder="Set an initial priority" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <DialogFooter>
                <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
                <Button type="submit" disabled={isLoading}>
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Create Alert
                </Button>
            </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
