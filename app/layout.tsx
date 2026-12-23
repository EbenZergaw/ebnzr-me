import type { Metadata } from "next";
import { Chakra_Petch, Inter } from "next/font/google";
import ThemeProvider from "@/components/theme/theme-provider";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { BackgroundBeams } from "@/components/ui/background-beams";

const chakraPetch = Chakra_Petch({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-chakra",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ebenezer Zergabachew",
  description: "This site is being rebuilt. New writing coming soon.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`wrapper ${chakraPetch.variable} ${inter.variable}`}
    >
      <body className="pb-20 lg:mt-0">
        <div className="lg:w-full max-w-screen-lg mx-auto rounded-md relative lg:flex flex-col antialiased px-5">
          <ThemeProvider>
            <Navbar />
            <div className="mt-12">{children}</div>
          </ThemeProvider>
        </div>
        <BackgroundBeams className="z-[-10]"></BackgroundBeams>
      </body>
    </html>
  );
}
