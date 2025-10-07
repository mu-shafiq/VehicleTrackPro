
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { addVehicle, updateVehicle } from "@/firebase/firestore/mutations";
import type { Firestore } from "firebase/firestore";
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { format } from "date-fns"
import { CalendarIcon } from "lucide-react";
import type { Vehicle } from "@/lib/types";


const formSchema = z.object({
  make: z.string().min(1, "Make is required."),
  model: z.string().min(1, "Model is required."),
  year: z.coerce.number().min(1900, "Invalid year.").max(new Date().getFullYear() + 1),
  plateNumber: z.string().min(1, "Plate number is required."),
  chassisNumber: z.string().min(1, "Chassis number is required."),
  insurance: z.object({
    provider: z.string().min(1, "Insurance provider is required."),
    policyNo: z.string().min(1, "Policy number is required."),
    expiresAt: z.date({
      required_error: "Expiry date is required.",
    }),
  }),
});

interface AddVehicleFormProps {
  db: Firestore | null;
  setOpen: (open: boolean) => void;
  vehicle?: Vehicle;
}

export function AddVehicleForm({ db, setOpen, vehicle }: AddVehicleFormProps) {
  const { toast } = useToast();
  const isEditMode = !!vehicle;

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: isEditMode ? {
      ...vehicle,
      year: vehicle.year,
      insurance: {
        ...vehicle.insurance,
        expiresAt: new Date(vehicle.insurance.expiresAt),
      }
    } : {
      make: "",
      model: "",
      year: new Date().getFullYear(),
      plateNumber: "",
      chassisNumber: "",
      insurance: {
        provider: "",
        policyNo: "",
        expiresAt: undefined,
      },
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!db) {
        toast({
            variant: "destructive",
            title: "Database not connected",
            description: "Please connect to Firebase to proceed.",
        });
        return;
    }
    
    const vehicleData = {
      ...values,
      insurance: {
        ...values.insurance,
        expiresAt: values.insurance.expiresAt.toISOString(),
      },
    };

    try {
        if (isEditMode) {
          // This would be an update operation
          // await updateVehicle(db, vehicle.id, vehicleData);
           toast({
            title: "Vehicle Updated",
            description: `${vehicleData.make} ${vehicleData.model} has been successfully updated. (Simulated)`,
        });
        } else {
            const newVehicle = {
                ...vehicleData,
                status: 'Idle',
                location: { lat: 0, lng: 0 },
                registrationDocs: [],
                maintenance: [],
            };
            await addVehicle(db, newVehicle);
            toast({
                title: "Vehicle Added",
                description: `${newVehicle.make} ${newVehicle.model} has been successfully registered.`,
            });
        }
        setOpen(false);
    } catch (error) {
        console.error("Error processing vehicle: ", error);
        toast({
            variant: "destructive",
            title: "Error",
            description: "Could not process the vehicle. Please try again.",
        });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="make"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Make</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. Toyota" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="model"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Model</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. Camry" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="year"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Year</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="e.g. 2023" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="plateNumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel>License Plate Number</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. AB 123 CD" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="chassisNumber"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Chassis Number (VIN)</FormLabel>
              <FormControl>
                <Input placeholder="Enter vehicle identification number" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="space-y-4 rounded-md border p-4">
            <h3 className="font-medium">Insurance Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <FormField
                    control={form.control}
                    name="insurance.provider"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Provider</FormLabel>
                        <FormControl>
                        <Input placeholder="e.g. Allstate" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="insurance.policyNo"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Policy Number</FormLabel>
                        <FormControl>
                        <Input placeholder="e.g. XYZ123456" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
            </div>
            <FormField
              control={form.control}
              name="insurance.expiresAt"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Expiry Date</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-full pl-3 text-left font-normal",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          {field.value ? (
                            format(field.value, "PPP")
                          ) : (
                            <span>Pick a date</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) =>
                          date < new Date()
                        }
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
        </div>
        <Button type="submit" className="w-full">{isEditMode ? 'Save Changes' : 'Add Vehicle'}</Button>
      </form>
    </Form>
  );
}
