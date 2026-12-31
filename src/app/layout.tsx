import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A New Year, A New Beginning | 2027",
  description: "A little celebration made with care.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}