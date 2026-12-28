import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "RAGNOR FITNESS | Train Beyond Limits",
  description: "Build strength, confidence and consistency at Ragnor Fitness. Explore training programmes, expert coaching and membership options.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}