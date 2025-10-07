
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
import { addDriver } from "@/firebase/firestore/mutations";
import type { Firestore } from "firebase/firestore";
import type { AddDriver } from "@/lib/types";

const formSchema = z.object({
  legalName: z.string().min(2, "Name is required."),
  contact: z.object({
      email: z.string().email("Invalid email address."),
      phone: z.string().min(10, "Phone number is required."),
  }),
  sector: z.string().optional(),
});

interface AddDriverFormProps {
  db: Firestore | null;
  setOpen: (open: boolean) => void;
}

export function AddDriverForm({ db, setOpen }: AddDriverFormProps) {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      legalName: "",
      contact: {
        email: "",
        phone: "",
      },
      sector: "",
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

    const newDriver: AddDriver = {
      ...values,
      status: "Offline",
      photoUrl: `https://picsum.photos/seed/${Math.random()}/100/100`,
      performance: { score: 0, tripsCompleted: 0, avgSpeed: 0 },
      credentials: [],
    };

    try {
      await addDriver(db, newDriver);
      toast({
        title: "Driver Added",
        description: `${newDriver.legalName} has been successfully registered.`,
      });
      setOpen(false);
    } catch (error) {
      console.error("Error adding driver: ", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not add the driver. Please try again.",
      });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="legalName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full Name</FormLabel>
              <FormControl>
                <Input placeholder="e.g. John Doe" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
                control={form.control}
                name="contact.email"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Email Address</FormLabel>
                    <FormControl>
                    <Input type="email" placeholder="e.g. john.doe@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                </FormItem>
                )}
            />
            <FormField
                control={form.control}
                name="contact.phone"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Phone Number</FormLabel>
                    <FormControl>
                    <Input type="tel" placeholder="e.g. (123) 456-7890" {...field} />
                    </FormControl>
                    <FormMessage />
                </FormItem>
                )}
            />
        </div>
        <FormField
            control={form.control}
            name="sector"
            render={({ field }) => (
            <FormItem>
                <FormLabel>Sector (Optional)</FormLabel>
                <FormControl>
                <Input placeholder="e.g. North-East" {...field} />
                </FormControl>
                <FormMessage />
            </FormItem>
            )}
        />
        
        <Button type="submit" className="w-full">Add Driver</Button>
      </form>
    </Form>
  );
}
