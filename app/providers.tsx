"use client";

import { BookingProvider } from "@/components/Booking/BookingContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return <BookingProvider>{children}</BookingProvider>;
}
