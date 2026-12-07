import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Your Spa | Beauty, Relaxation & Confidence",
  description: "Discover a more beautiful you with personalized salon and spa experiences.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
