import React from "react";
import { headers } from "next/headers";
import { LanguageProvider } from "@/components/LanguageContext";
import { ToastProvider } from "@/components/ToastContext";
import { BookingProvider } from "@/components/BookingContext";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TrustStrip } from "@/components/TrustStrip";
import { Portfolio } from "@/components/Portfolio";
import { Services } from "@/components/Services";
import { About } from "@/components/About";
import { Testimonials } from "@/components/Testimonials";
import { Faq } from "@/components/Faq";
import { Booking } from "@/components/Booking";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { ScrollProgressRail } from "@/components/ScrollProgressRail";
import { extractClientContext } from "@/lib/clientContext";

export default async function HomePage() {
  const clientContext = extractClientContext(await headers());

  return (
    <LanguageProvider>
      <ToastProvider>
        <BookingProvider>
          <Navbar />
          <ScrollProgressRail />
          <main id="main-content">
            <Hero />
            <TrustStrip />
            <Portfolio />
            <Services />
            <About />
            <Testimonials />
            <Faq />
            <Booking clientContext={clientContext} />
          </main>
          <Footer />
          <WhatsAppFab />
        </BookingProvider>
      </ToastProvider>
    </LanguageProvider>
  );
}
