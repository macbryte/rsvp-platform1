import type { Metadata } from 'next';
import './globals.css';
import Navigation from '@/components/Navigation';
import { AuthProvider } from '@/context/AuthContext';

export const metadata: Metadata = {
  title: 'Elegant RSVP - Sophisticated Event Planning',
  description: 'Premium RSVP and event management platform for elegant occasions and professional events',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <div className="flex flex-col min-h-screen">
            <Navigation />
            <main className="flex-grow pt-16">
              {children}
            </main>
            <footer className="bg-gray-50 py-8 border-t border-gray-200">
              <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:justify-between items-center">
                  <div className="text-center md:text-left mb-4 md:mb-0">
                    <p className="text-sm text-gray-600">
                      &copy; {new Date().getFullYear()} Elegant RSVP. All rights reserved.
                    </p>
                  </div>
                  <div className="flex justify-center md:justify-end space-x-6">
                    <a href="#" className="text-sm text-gray-600 hover:text-accent">Privacy Policy</a>
                    <a href="#" className="text-sm text-gray-600 hover:text-accent">Terms of Service</a>
                    <a href="#" className="text-sm text-gray-600 hover:text-accent">Contact Us</a>
                  </div>
                </div>
              </div>
            </footer>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
