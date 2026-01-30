import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Farrington Road | Modern Software Development",
  description: "We build exceptional software products. From concept to launch, we help startups and enterprises ship faster.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
