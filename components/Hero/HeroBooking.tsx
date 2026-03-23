"use client";

import { useBooking } from "@/components/Booking/BookingContext";

export function HeroBooking() {
  const { openBooking } = useBooking();
  return (
    <button type="button" className="ctaPrimary" onClick={openBooking}>
      Book your ride
    </button>
  );
}
