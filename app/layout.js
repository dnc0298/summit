import "./globals.css";
import localFont from "next/font/local";
import Header from "@/components/Header";
import PageTransition from "@/components/PageTransition";
import InitialLoader from "@/components/InitialLoader";

const futura = localFont({
  src: "./fonts/Futura-Md-BT-Bold.ttf",
  variable: "--font-futura-local",
  weight: "700",
  style: "normal",
  display: "swap",
});

const hybi = localFont({
  src: [
    { path: "./fonts/Hybi-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Hybi-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/Hybi-Bold.woff2", weight: "700", style: "bold" },
  ],
  variable: "--font-hybi-local",
  display: "swap",
});

export const metadata = {
  title: "Summit.",
  description:
    "Product Designer care lucrează la experiențe digitale, produse AI și sisteme inteligente.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ro" className={`${futura.variable} ${hybi.variable} h-full antialiased`}>
      <body className="relative min-h-full flex flex-col">
        <InitialLoader />
        <Header />
        <PageTransition />
        {children}
      </body>
    </html>
  );
}
