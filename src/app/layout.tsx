import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Learn Car Driving in 10 Days | Raviraj Driving School",
  description:
    "Professional car driving training in 10 days. Starting ₹2500. Experienced trainer and practical road training in Manasa, Neemuch.",
  keywords: "driving school, car training, learn driving, driving lessons, Manasa, Neemuch",
  verification: {
    google: "vMQeKXKG1Tik-KT3r47NCOf6LVaDQ8K9FpktamJr3T0",
  },
  openGraph: {
    title: "Learn Car Driving in 10 Days",
    description: "Professional car driving training starting ₹2500",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
