
"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PlusCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { EmergencyAlert } from "@/lib/types";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { drivers, vehicles } from "@/lib/placeholder-data";

type AddEmergencyAlertDialogProps = {
    onAlertCreated: (alert: EmergencyAlert) => void;
};

export function AddEmergencyAlertDialog({ onAlertCreated }: AddEmergencyAlertDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [vehicleId, setVehicleId] = useState("");
  const [details, setDetails] = useState("");
  const [priority, setPriority] = useState<'high' | 'medium' | 'low'>("medium");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const vehicle = vehicles.find(v => v.id === vehicleId);
    if (!vehicle || !vehicle.driverId) {
        toast({
            variant: "destructive",
            title: "Invalid Vehicle ID",
            description: "Please select a valid vehicle with an assigned driver.",
        });
        return;
    }

    const newAlert: EmergencyAlert = {
        id: `ALT${Date.now()}`,
        vehicleId,
        driverId: vehicle.driverId,
        timestamp: new Date().toISOString(),
        location: { // Using a random location for now
            lat: 34.0522 + (Math.random() - 0.5) * 0.1,
            lng: -118.2437 + (Math.random() - 0.5) * 0.1,
        },
        details,
        status: "New",
        priority,
    };
    
    onAlertCreated(newAlert);
    toast({
        title: "Alert Created",
        description: `Emergency alert for ${vehicleId} has been logged.`,
    });
    setIsOpen(false);
    setVehicleId("");
    setDetails("");
    setPriority("medium");
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          New Alert
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create Manual Emergency Alert</DialogTitle>
          <DialogDescription>
            Log a new emergency alert. This will appear on the dashboard and notify relevant personnel.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="vehicleId">Vehicle</Label>
                <Select value={vehicleId} onValueChange={setVehicleId}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a vehicle" />
                    </SelectTrigger>
                    <SelectContent>
                        {vehicles.map(v => (
                             <SelectItem key={v.id} value={v.id}>{v.make} {v.model} ({v.plateNumber})</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-2">
                <Label htmlFor="priority">Priority</Label>
                 <Select value={priority} onValueChange={(v) => setPriority(v as any)}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-2">
                <Label htmlFor="details">Alert Details</Label>
                <Textarea
                    id="details"
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Describe the emergency situation..."
                    required
                />
            </div>
            <DialogFooter>
                <Button type="button" variant="ghost" onClick={() => setIsOpen(false)}>Cancel</Button>
                <Button type="submit">Create Alert</Button>
            </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
