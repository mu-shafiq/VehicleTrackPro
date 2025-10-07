import type { Metadata } from 'next';
import './globals.css';
import { DashboardShell } from '@/components/dashboard-shell';
import { Toaster } from '@/components/ui/toaster';
import {
  initializeFirebase,
  FirebaseClientProvider,
} from '@/firebase';

export const metadata: Metadata = {
  title: 'VehicleTrack Pro',
  description: 'Vehicle Registration & Tracking App',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { firebaseApp, firestore, auth } = initializeFirebase();
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&family=Source+Code+Pro:wght@400;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <FirebaseClientProvider
            firebaseApp={firebaseApp}
            firestore={firestore}
            auth={auth}
          >
          <DashboardShell>{children}</DashboardShell>
          <Toaster />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
