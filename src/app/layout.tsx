import type { Metadata } from "next";
import { 
  Playfair_Display, 
  Montserrat, 
  Pacifico, 
  Lato, 
  Seaweed_Script, 
  Roboto, 
  Original_Surfer, 
  Open_Sans,
  Lavishly_Yours,
  Cookie,
  Cinzel,
  Rouge_Script
} from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const pacifico = Pacifico({
  variable: "--font-pacifico",
  weight: "400",
  subsets: ["latin"],
});

const lato = Lato({
  variable: "--font-lato",
  weight: ["400", "700"],
  subsets: ["latin"],
});

const seaweedScript = Seaweed_Script({
  variable: "--font-seaweed",
  weight: "400",
  subsets: ["latin"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  weight: ["400", "700"],
  subsets: ["latin"],
});

const originalSurfer = Original_Surfer({
  variable: "--font-surfer",
  weight: "400",
  subsets: ["latin"],
});

const openSans = Open_Sans({
  variable: "--font-opensans",
  subsets: ["latin"],
});

const lavishly = Lavishly_Yours({
  variable: "--font-lavishly",
  weight: "400",
  subsets: ["latin"],
});

const cookie = Cookie({
  variable: "--font-cookie",
  weight: "400",
  subsets: ["latin"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
});

const rougeScript = Rouge_Script({
  variable: "--font-rouge-script",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Uncharted Seas Entertainment",
  description: "Uncharted Seas Entertainment",
  icons: {
    icon: "/media/uncharted-seas-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${montserrat.variable} ${pacifico.variable} ${lato.variable} ${seaweedScript.variable} ${roboto.variable} ${originalSurfer.variable} ${openSans.variable} ${lavishly.variable} ${cookie.variable} ${cinzel.variable} ${rougeScript.variable} antialiased font-sans flex flex-col min-h-screen overflow-x-hidden`}
      >
        <Navbar />
        <main className="flex-grow flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
