import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { cookies } from "next/headers";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nlogs-alpha.vercel.app"),
  verification: {
    google: "cHGEiakZhubPGsM9sZeN5YqzkhM2fvwkYhYzcRKIr7E",
  },
  title: "nlogs — Nathan's Logs",
  description: "A personal developer journal documenting what I'm learning, building, breaking, and thinking about across software and technology.",
  openGraph: {
    title: "nlogs — Nathan's Logs",
    description:
      "A personal developer journal documenting what I'm learning, building, breaking, and thinking about across software and technology.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "nlogs — Nathan's Logs",
    description:
      "A personal developer journal documenting what I'm learning, building, breaking, and thinking about across software and technology.",
  },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const cookieStore = await cookies();
  const theme = cookieStore.get("theme")?.value === "dark" ? "dark" : "light";


  return (
    <html lang="en" data-theme={theme} suppressHydrationWarning>
      <body className={`${inter.variable}`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}