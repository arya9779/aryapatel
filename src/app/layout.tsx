import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Arya Patel | DevOps Engineer",
  description: "DevOps Enthusiast | Cloud Automation & AIOps Aspirant",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={cn(
          inter.variable,
          jetbrainsMono.variable,
          "antialiased bg-zinc-950 text-slate-200 font-sans selection:bg-emerald-500/30 selection:text-emerald-200"
        )}
      >
        {children}
      </body>
    </html>
  );
}
