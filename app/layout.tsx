import type { Metadata } from "next";
import "./globals.css";

import { Open_Sans } from 'next/font/google'


const openSans = Open_Sans({
  weight: ['300','700'], // Light
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: "Pet Sitter",
  description: "",
  icons: {
    icon: '/icon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={openSans.className}>
        {children}
      </body>
    </html>
  );
}
