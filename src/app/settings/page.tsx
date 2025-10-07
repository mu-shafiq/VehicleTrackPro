
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';

const profileFormSchema = z.object({
  displayName: z.string().min(2, 'Display name must be at least 2 characters.'),
  email: z.string().email('Please enter a valid email address.'),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;

const defaultProfileValues: Partial<ProfileFormValues> = {
  displayName: 'John Doe',
  email: 'j.doe@example.com',
};

export default function SettingsPage() {
  const { toast } = useToast();

  const profileForm = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: defaultProfileValues,
    mode: 'onChange',
  });

  function onProfileSubmit(data: ProfileFormValues) {
    toast({
      title: 'Profile Updated',
      description: 'Your profile information has been successfully updated.',
    });
  }

  function onLanguageSubmit(data: any) {
     toast({
      title: 'Preferences Saved',
      description: 'Your language and region settings have been saved.',
    });
  }
  
  function onSecuritySubmit(data: any) {
     toast({
      title: 'Security Settings Updated',
      description: 'Your security preferences have been successfully saved.',
    });
  }

  return (
    <div className="flex flex-col gap-8">
      <section>
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Settings
        </h1>
        <p className="text-muted-foreground">
          Manage your account settings, preferences, and security.
        </p>
      </section>

      <div className="grid gap-6">
        <Card>
          <Form {...profileForm}>
            <form onSubmit={profileForm.handleSubmit(onProfileSubmit)}>
              <CardHeader>
                <CardTitle>My Profile</CardTitle>
                <CardDescription>
                  Update your personal information here.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={profileForm.control}
                  name="displayName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Display Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Your Name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={profileForm.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="your@email.com" {...field} />
                      </FormControl>
                      <FormDescription>
                        This is the email address you use to log in.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
              <CardFooter className="border-t px-6 py-4">
                <Button type="submit">Save Changes</Button>
              </CardFooter>
            </form>
          </Form>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Language & Region</CardTitle>
                <CardDescription>
                    Set your preferred language and operational zone.
                </CardDescription>
            </CardHeader>
             <CardContent className="space-y-4">
                 <FormItem>
                    <FormLabel>Preferred Language</FormLabel>
                     <Select defaultValue="en">
                      <SelectTrigger>
                        <SelectValue placeholder="Select a language" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="es">Español</SelectItem>
                        <SelectItem value="fr">Français</SelectItem>
                      </SelectContent>
                    </Select>
                 </FormItem>
                 <FormItem>
                    <FormLabel>Zone ID</FormLabel>
                    <Input defaultValue="ZONE-NORTH-1A" />
                    <FormDescription>
                        This is the geographical or operational zone you belong to.
                    </FormDescription>
                 </FormItem>
              </CardContent>
              <CardFooter className="border-t px-6 py-4">
                <Button onClick={onLanguageSubmit}>Save Preferences</Button>
              </CardFooter>
        </Card>
        
         <Card>
            <CardHeader>
                <CardTitle>Security</CardTitle>
                <CardDescription>
                    Manage your account security settings.
                </CardDescription>
            </CardHeader>
             <CardContent className="space-y-4">
                <div className="flex items-center justify-between rounded-lg border p-4">
                    <div>
                        <h3 className="font-medium">Multi-Factor Authentication (MFA)</h3>
                        <p className="text-sm text-muted-foreground">
                            Require a second form of verification to protect your account.
                        </p>
                    </div>
                    <Switch defaultChecked={true} aria-label="Toggle MFA" />
                </div>
              </CardContent>
              <CardFooter className="border-t px-6 py-4">
                <Button onClick={onSecuritySubmit}>Save Security Settings</Button>
              </CardFooter>
        </Card>
      </div>
    </div>
  );
}
