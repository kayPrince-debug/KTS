"use client";

import { useBooking } from "@/components/Booking/BookingContext";

export function FinalCTABooking() {
  const { openBooking } = useBooking();
  return (
    <button type="button" className="ctaPrimary" onClick={openBooking}>
      Complete booking
    </button>
  );
}
