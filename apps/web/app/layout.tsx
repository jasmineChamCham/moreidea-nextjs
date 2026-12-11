import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MoreIdea",
  description: "MoreIdea — collect and explore ideas.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi"><body>{children}</body></html>;
}
