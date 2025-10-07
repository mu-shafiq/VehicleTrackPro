
// Using a client component to simulate real-time updates
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { vehicles as initialVehicles, placeholderImages } from "@/lib/placeholder-data";
import { Car, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Vehicle } from "@/lib/types";

type VehiclePosition = {
  id: string;
  top: string;
  left: string;
  status: "Moving" | "Idle" | "Emergency";
};

const initialPositions: VehiclePosition[] = [
  { id: "VH001", top: "30%", left: "40%", status: "Moving" },
  { id: "VH002", top: "50%", left: "60%", status: "Idle" },
  { id: "VH003", top: "25%", left: "75%", status: "Emergency" },
  { id: "VH004", top: "70%", left: "20%", status: "Moving" },
  { id: "VH005", top: "80%", left: "55%", status: "Idle" },
  { id: "VH006", top: "45%", left: "15%", status: "Moving" },
];

export default function TrackingPage() {
  const [vehiclePositions, setVehiclePositions] = useState(initialPositions);
  const [selectedVehicle, setSelectedVehicle] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setVehiclePositions((prevPositions) =>
        prevPositions.map((p) => {
          if (p.status === "Moving") {
            const newTop = Math.min(95, Math.max(5, parseFloat(p.top) + (Math.random() - 0.5) * 4));
            const newLeft = Math.min(95, Math.max(5, parseFloat(p.left) + (Math.random() - 0.5) * 4));
            return { ...p, top: `${newTop}%`, left: `${newLeft}%` };
          }
          return p;
        })
      );
    }, 2000); // Update every 2 seconds to simulate 30s updates faster for demo

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex h-[calc(100vh-11rem)] flex-col gap-8">
      <section>
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Real-time Location Tracking
        </h1>
        <p className="text-muted-foreground">
          Track vehicle locations with simulated 30s updates.
        </p>
      </section>

      <div className="grid h-full grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="col-span-1 flex flex-col">
          <CardHeader>
            <CardTitle>Vehicles</CardTitle>
          </CardHeader>
          <CardContent className="flex-grow overflow-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Vehicle</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {initialVehicles.map((vehicle) => (
                  <TableRow
                    key={vehicle.id}
                    className="cursor-pointer"
                    onClick={() => setSelectedVehicle(vehicle.id)}
                    data-state={selectedVehicle === vehicle.id ? 'selected' : ''}
                  >
                    <TableCell className="font-medium">{vehicle.make} {vehicle.model}</TableCell>
                    <TableCell>
                       <Badge variant={
                          vehicle.status === 'Moving' ? 'default' :
                          vehicle.status === 'Idle' ? 'secondary' : 'destructive'
                        }>
                        {vehicle.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="col-span-1 lg:col-span-2 relative overflow-hidden">
          <Image
            src={placeholderImages.map}
            alt="Map of a city"
            fill
            className="object-cover"
            data-ai-hint="city map"
          />
          {vehiclePositions.map((pos) => {
            const vehicle = initialVehicles.find(v => v.id === pos.id);
            if (!vehicle) return null;
            return (
                <div
                key={pos.id}
                className="absolute transform -translate-x-1/2 -translate-y-full transition-all duration-1000 ease-linear"
                style={{ top: pos.top, left: pos.left }}
                >
                <div className="relative group">
                    <MapPin className={cn(
                        "h-8 w-8 drop-shadow-lg",
                        pos.status === 'Emergency' ? "text-destructive" : "text-primary",
                        selectedVehicle === pos.id ? "h-10 w-10" : ""
                    )} />
                    <div className="absolute bottom-full mb-2 hidden w-max -translate-x-1/2 left-1/2 rounded-md bg-popover px-2 py-1 text-sm text-popover-foreground shadow-md group-hover:block">
                    {vehicle.make} {vehicle.model}
                    </div>
                </div>
                </div>
            )
          })}
        </Card>
      </div>
    </div>
  );
}
