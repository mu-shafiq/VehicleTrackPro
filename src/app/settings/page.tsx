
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

const profileFormSchema = z.object({
  displayName: z.string().min(2, 'Display name must be at least 2 characters.'),
  email: z.string().email('Please enter a valid email address.'),
});

const languageFormSchema = z.object({
    language: z.string(),
    zoneId: z.string(),
});

const securityFormSchema = z.object({
    mfaEnabled: z.boolean(),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;
type LanguageFormValues = z.infer<typeof languageFormSchema>;
type SecurityFormValues = z.infer<typeof securityFormSchema>;


const defaultProfileValues: Partial<ProfileFormValues> = {
  displayName: 'John Doe',
  email: 'j.doe@example.com',
};

const defaultLanguageValues: Partial<LanguageFormValues> = {
    language: 'en',
    zoneId: 'ZONE-NORTH-1A',
};

const defaultSecurityValues: Partial<SecurityFormValues> = {
    mfaEnabled: true,
};

export default function SettingsPage() {
  const { toast } = useToast();

  const profileForm = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: defaultProfileValues,
    mode: 'onChange',
  });
  
  const languageForm = useForm<LanguageFormValues>({
    resolver: zodResolver(languageFormSchema),
    defaultValues: defaultLanguageValues,
    mode: 'onChange',
  });

  const securityForm = useForm<SecurityFormValues>({
    resolver: zodResolver(securityFormSchema),
    defaultValues: defaultSecurityValues,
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
            <Form {...languageForm}>
              <form onSubmit={languageForm.handleSubmit(onLanguageSubmit)}>
                <CardHeader>
                    <CardTitle>Language & Region</CardTitle>
                    <CardDescription>
                        Set your preferred language and operational zone.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <FormField
                    control={languageForm.control}
                    name="language"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Preferred Language</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Select a language" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                            <SelectItem value="en">English</SelectItem>
                            <SelectItem value="es">Español</SelectItem>
                            <SelectItem value="fr">Français</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                        control={languageForm.control}
                        name="zoneId"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Zone ID</FormLabel>
                                <FormControl>
                                    <Input {...field} />
                                </FormControl>
                                <FormDescription>
                                    This is the geographical or operational zone you belong to.
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </CardContent>
                <CardFooter className="border-t px-6 py-4">
                    <Button type="submit">Save Preferences</Button>
                </CardFooter>
              </form>
            </Form>
        </Card>
        
         <Card>
            <Form {...securityForm}>
                <form onSubmit={securityForm.handleSubmit(onSecuritySubmit)}>
                    <CardHeader>
                        <CardTitle>Security</CardTitle>
                        <CardDescription>
                            Manage your account security settings.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <FormField
                            control={securityForm.control}
                            name="mfaEnabled"
                            render={({ field }) => (
                                <FormItem className="flex items-center justify-between rounded-lg border p-4">
                                    <div>
                                        <FormLabel>Multi-Factor Authentication (MFA)</FormLabel>
                                        <FormDescription>
                                            Require a second form of verification to protect your account.
                                        </FormDescription>
                                    </div>
                                    <FormControl>
                                        <Switch
                                            checked={field.value}
                                            onCheckedChange={field.onChange}
                                            aria-label="Toggle MFA"
                                        />
                                    </FormControl>
                                </FormItem>
                            )}
                        />
                    </CardContent>
                    <CardFooter className="border-t px-6 py-4">
                        <Button type="submit">Save Security Settings</Button>
                    </CardFooter>
                </form>
            </Form>
        </Card>
      </div>
    </div>
  );
}
