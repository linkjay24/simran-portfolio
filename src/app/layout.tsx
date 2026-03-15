import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Simran Sharma | Storyteller in Progress",
  description: "Personal portfolio of Simran Sharma — Mass Communication student, branding enthusiast, and creative strategist based in Ahmedabad, Gujarat.",
  keywords: ["Simran Sharma", "Mass Communication", "Portfolio", "Branding", "Creative Strategy", "Ahmedabad"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
