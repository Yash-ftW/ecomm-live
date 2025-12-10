import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Bricolage_Grotesque,
  Raleway,
} from "next/font/google";
import "./globals.css";
import Navbar from "@/components/organism/Navbar";
import Container from "@/components/molecules/Container";
import TanstackProvider from "@/provider/TanstackProvider";
import { ToastContainer } from "react-toastify";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bricolageGrotesque = Bricolage_Grotesque({
  variable: "--font-bricolage-grotesque",
  subsets: ["latin"],
});
const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ShopMe",
  description: "Ecommerce platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${bricolageGrotesque.variable} ${raleway.variable} antialiased`}
      >
        <TanstackProvider>
          <Container>
            <Navbar />
            {children}
          </Container>
          <ToastContainer position="bottom-right" />
        </TanstackProvider>
      </body>
    </html>
  );
}
