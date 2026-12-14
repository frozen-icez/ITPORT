import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IT Infrastructure & Systems Engineer | Portfolio",
  description:
    "Professional portfolio showcasing enterprise IT infrastructure, systems administration, network engineering, project leadership and hybrid cloud development.",
  metadataBase: new URL("https://example.vercel.app"),
  openGraph: {
    title: "IT Infrastructure & Systems Engineer",
    description: "Enterprise Infrastructure | Network | Systems | Hybrid Cloud",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
