import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Piyush Singh Thakur | Frontend Developer",
  description:
    "Piyush Singh Thakur is a frontend developer in Jabalpur, India, building responsive web interfaces with React, Next.js, and JavaScript. Explore his work.",
  applicationName: "Piyush Singh Thakur Portfolio",
  keywords: [
    "Piyush Singh Thakur",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "JavaScript",
    "Responsive Web Design",
    "Jabalpur",
    "Frontend Portfolio",
  ],
  authors: [{ name: "Piyush Singh Thakur" }],
  creator: "Piyush Singh Thakur",
  publisher: "Piyush Singh Thakur",
  robots: { index: true, follow: true },
  openGraph: {
    title: "Piyush Singh Thakur | Frontend Developer",
    description:
      "Explore Piyush Singh Thakur’s frontend work, including responsive web interfaces and projects built with React, Next.js, and JavaScript.",
    siteName: "Piyush Singh Thakur Portfolio",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Piyush Singh Thakur | Frontend Developer",
    description:
      "Frontend developer building responsive web interfaces with React, Next.js, and JavaScript.",
    creator: "@pxvush",
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`light ${playfair.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased overflow-x-hidden w-full" suppressHydrationWarning>
        <ThemeProvider>
          {children}
          <div className="grain-overlay" />
        </ThemeProvider>
      </body>
    </html>
  );
}
