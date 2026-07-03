import Footer from "@/components/layout/Footer";
import { domAnimation, LazyMotion } from "framer-motion";
import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={` h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <LazyMotion features={domAnimation} strict>
          {children}
          <Footer />
        </LazyMotion>
      </body>
    </html>
  );
}
