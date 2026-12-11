import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NextDoor India | Meet Your Future Neighbors",
  description: "Meet your future neighbors before buying a home.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
