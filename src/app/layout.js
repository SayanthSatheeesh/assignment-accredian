import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Accredian Enterprise — Next-Gen Corporate Training Solutions",
  description:
    "Cultivate high-performance teams through expert learning. Tailored solutions, industry insights, and expert guidance for enterprise workforce development.",
  keywords: [
    "corporate training",
    "enterprise learning",
    "skill development",
    "professional training",
    "Accredian",
  ],
  openGraph: {
    title: "Accredian Enterprise — Next-Gen Corporate Training",
    description:
      "Transform your workforce with customized training solutions designed for enterprise excellence.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-white text-slate-900">
        {children}
      </body>
    </html>
  );
}
