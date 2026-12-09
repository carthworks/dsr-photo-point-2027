import React from "react";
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
import { Booking } from "@/components/Booking";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { ScrollProgressRail } from "@/components/ScrollProgressRail";

export default function HomePage() {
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
            <Booking />
          </main>
          <Footer />
          <WhatsAppFab />
        </BookingProvider>
      </ToastProvider>
    </LanguageProvider>
  );
}
