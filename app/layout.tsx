import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Waypoint — AI Travel Planning for the Curious",
  description:
    "Stop spending 20 hours planning. Waypoint uses AI to build your perfect trip in minutes — personalized itineraries, curated stays, real-time updates.",
  openGraph: {
    title: "Waypoint — AI Travel Planning for the Curious",
    description:
      "Stop spending 20 hours planning. Waypoint uses AI to build your perfect trip in minutes.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}
