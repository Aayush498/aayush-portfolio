import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import CustomCursor from "@/components/CustomCursor";
import ContactModal from "@/components/ContactModal";
import { ContactModalProvider } from "@/lib/contact-modal-context";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aayush Jha — Data Engineer & Backend Developer",
  description:
    "Portfolio of Aayush Jha — Data Engineer at ZS Associates, building scalable ETL pipelines and backend systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ContactModalProvider>
          <div className="noise-overlay" />
          <CustomCursor />
          <Nav />
          {children}
          <ContactModal />
        </ContactModalProvider>
      </body>
    </html>
  );
}
