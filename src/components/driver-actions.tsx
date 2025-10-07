
'use client';

import { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Eye, FilePenLine, MessageSquare, Phone, Mail, FileText } from 'lucide-react';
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
import type { Driver } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
import { format } from 'date-fns';
import { Textarea } from './ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Input } from './ui/input';


export function DriverActions({ driver }: { driver: Driver }) {
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isMessageOpen, setIsMessageOpen] = useState(false);
  const { toast } = useToast();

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
            View Profile
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => setIsEditOpen(true)}>
            <FilePenLine className="mr-2 h-4 w-4" />
            Edit
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => setIsMessageOpen(true)}>
            <MessageSquare className="mr-2 h-4 w-4" />
            Message
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* View Profile Dialog */}
      <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader className="items-center text-center">
             <Avatar className="h-20 w-20">
                <AvatarImage
                    src={driver.photoUrl}
                    alt={driver.legalName}
                    data-ai-hint="driver avatar"
                />
                <AvatarFallback>
                    {driver.legalName.split(" ").map((n) => n[0]).join("")}
                </AvatarFallback>
            </Avatar>
            <DialogTitle className="text-2xl">{driver.legalName}</DialogTitle>
            <DialogDescription>Driver ID: {driver.id}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4 text-sm">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-muted-foreground">
                    <Mail className="h-4 w-4"/>
                    <span>Email</span>
                </div>
                <span className="font-medium">{driver.contact.email}</span>
            </div>
             <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-muted-foreground">
                    <Phone className="h-4 w-4"/>
                    <span>Phone</span>
                </div>
                <span className="font-medium">{driver.contact.phone}</span>
            </div>

            <Separator/>
            
             <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                    <p className="text-xs text-muted-foreground">Performance</p>
                    <p className="font-semibold text-lg">{driver.performance.score}%</p>
                </div>
                 <div>
                    <p className="text-xs text-muted-foreground">Trips</p>
                    <p className="font-semibold text-lg">{driver.performance.tripsCompleted}</p>
                </div>
                 <div>
                    <p className="text-xs text-muted-foreground">Avg. Speed</p>
                    <p className="font-semibold text-lg">{driver.performance.avgSpeed} km/h</p>
                </div>
            </div>

            {driver.credentials.length > 0 && <Separator />}
             {driver.credentials.length > 0 && <div className="space-y-2">
                <h4 className="font-semibold">Credentials</h4>
                {driver.credentials.map((c,i) => (
                    <div key={i} className="flex justify-between items-center text-xs">
                        <div className="flex items-center gap-2">
                           <FileText className="h-4 w-4 text-muted-foreground" />
                           <span className="text-muted-foreground">{c.type}</span>
                        </div>
                        {c.expiresAt && <span className="font-medium">Expires {format(new Date(c.expiresAt), "PP")}</span>}
                    </div>
                ))}
            </div>}
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Driver Sheet */}
      <Sheet open={isEditOpen} onOpenChange={setIsEditOpen}>
        <SheetContent className="sm:max-w-lg">
          <SheetHeader>
            <SheetTitle>Edit Driver Profile</SheetTitle>
            <SheetDescription>
              Update contact information and details for {driver.legalName}.
            </SheetDescription>
          </SheetHeader>
          <div className="space-y-4 py-6">
            <div className="space-y-2">
                <label className="text-sm font-medium">Legal Name</label>
                <Input defaultValue={driver.legalName} />
            </div>
            <div className="space-y-2">
                <label className="text-sm font-medium">Email Address</label>
                <Input type="email" defaultValue={driver.contact.email} />
            </div>
            <div className="space-y-2">
                <label className="text-sm font-medium">Phone Number</label>
                <Input type="tel" defaultValue={driver.contact.phone} />
            </div>
             <div className="space-y-2">
                <label className="text-sm font-medium">Assigned Sector</label>
                <Input defaultValue={driver.sector || ''} />
            </div>
            <Button className="w-full" onClick={() => {
                toast({ title: "Profile Updated", description: `${driver.legalName}'s profile has been saved.` });
                setIsEditOpen(false);
            }}>Save Changes</Button>
          </div>
        </SheetContent>
      </Sheet>

      {/* Message Driver Dialog */}
      <Dialog open={isMessageOpen} onOpenChange={setIsMessageOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Message {driver.legalName}</DialogTitle>
            <DialogDescription>
              Compose a direct message to be sent to the driver's device.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Textarea placeholder="Type your message here..." rows={5} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsMessageOpen(false)}>Cancel</Button>
            <Button onClick={() => {
                toast({ title: "Message Sent", description: `Your message has been sent to ${driver.legalName}.` });
                setIsMessageOpen(false);
            }}>Send Message</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
