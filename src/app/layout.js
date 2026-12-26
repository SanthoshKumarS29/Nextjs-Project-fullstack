import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "./SmoothScrollProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
    title: "Design & Development Studio",
    description:
        "We craft digital experiences that inspire and convert",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
