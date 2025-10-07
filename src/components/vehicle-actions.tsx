
'use client';

import { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, UploadCloud, FilePenLine, Eye } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import type { Vehicle } from '@/lib/types';
import { AddVehicleForm } from './add-vehicle-form';
import { useFirestore } from '@/firebase';
import { Badge } from './ui/badge';
import { format } from 'date-fns';
import { Separator } from './ui/separator';

export function VehicleActions({ vehicle }: { vehicle: Vehicle }) {
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const db = useFirestore();

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button aria-haspopup="true" size="icon" variant="ghost">
            <MoreHorizontal className="h-4 w-4" />
            <span className="sr-only">Toggle menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onSelect={() => setIsDetailsOpen(true)}>
            <Eye className="mr-2 h-4 w-4" />
            View Details
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => setIsEditOpen(true)}>
            <FilePenLine className="mr-2 h-4 w-4" />
            Edit
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => setIsUploadOpen(true)}>
            <UploadCloud className="mr-2 h-4 w-4" />
            Upload Documents
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* View Details Dialog */}
      <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {vehicle.make} {vehicle.model}
            </DialogTitle>
            <DialogDescription>
              Details for license plate{' '}
              <span className="font-mono font-medium">{vehicle.plateNumber}</span>
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Status</span>
              <Badge
                variant={
                  vehicle.status === 'Moving'
                    ? 'default'
                    : vehicle.status === 'Idle'
                    ? 'secondary'
                    : 'destructive'
                }
              >
                {vehicle.status}
              </Badge>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Year</span>
              <span className="font-medium">{vehicle.year}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Chassis Number</span>
              <span className="font-medium font-code">{vehicle.chassisNumber}</span>
            </div>
             <div className="flex justify-between">
              <span className="text-muted-foreground">Assigned Driver</span>
              <span className="font-medium">{vehicle.driverId || 'Unassigned'}</span>
            </div>
            <Separator />
            <div className="space-y-2">
                <h4 className="font-semibold">Insurance Information</h4>
                 <div className="flex justify-between">
                    <span className="text-muted-foreground">Provider</span>
                    <span className="font-medium">{vehicle.insurance.provider}</span>
                </div>
                 <div className="flex justify-between">
                    <span className="text-muted-foreground">Policy Number</span>
                    <span className="font-medium font-code">{vehicle.insurance.policyNo}</span>
                </div>
                 <div className="flex justify-between">
                    <span className="text-muted-foreground">Expires On</span>
                    <span className="font-medium">{format(new Date(vehicle.insurance.expiresAt), "PPP")}</span>
                </div>
            </div>

             {vehicle.maintenance.length > 0 && <Separator />}
             {vehicle.maintenance.length > 0 && <div className="space-y-2">
                <h4 className="font-semibold">Maintenance History</h4>
                {vehicle.maintenance.map((m,i) => (
                    <div key={i} className="flex justify-between text-xs">
                        <span className="text-muted-foreground">{m.type} on {format(new Date(m.date), "PP")}</span>
                        <span className="font-medium">${m.cost}</span>
                    </div>
                ))}
            </div>}
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Vehicle Sheet */}
      <Sheet open={isEditOpen} onOpenChange={setIsEditOpen}>
        <SheetContent className="sm:max-w-2xl overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Edit Vehicle</SheetTitle>
            <SheetDescription>
              Update the details for the vehicle with license plate{' '}
              <span className="font-mono font-medium">{vehicle.plateNumber}</span>.
            </SheetDescription>
          </SheetHeader>
          <div className="py-4">
             <AddVehicleForm db={db} setOpen={setIsEditOpen} vehicle={vehicle} />
          </div>
        </SheetContent>
      </Sheet>

      {/* Upload Documents Dialog */}
      <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Upload Vehicle Documents</DialogTitle>
            <DialogDescription>
              Upload registration, insurance, or other documents for {vehicle.make} {vehicle.model}.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <div className="flex items-center justify-center w-full">
                <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-muted hover:bg-secondary">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <UploadCloud className="w-8 h-8 mb-4 text-muted-foreground" />
                        <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                        <p className="text-xs text-muted-foreground">PDF, PNG, JPG (MAX. 5MB)</p>
                    </div>
                    <input id="dropzone-file" type="file" className="hidden" />
                </label>
            </div> 
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsUploadOpen(false)}>Cancel</Button>
            <Button>Upload</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
