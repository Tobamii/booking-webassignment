// api.js
//
// The ONLY file that talks to the backend.
// Stage 3: every function now uses fetch() against the Express server.

// ---------- Rooms ----------

async function getRooms() {
  const response = await fetch("/api/rooms");
  return await response.json();
}

async function getRoomById(id) {
  const response = await fetch(`/api/rooms/${id}`);
  return await response.json();
}

// ---------- Bookings ----------

async function getBookings() {
  const response = await fetch("/api/bookings");
  return await response.json();
}

async function createBooking(bookingData) {
  const response = await fetch("/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bookingData),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || "Could not create booking");
  }

  return result;
}

async function deleteBooking(id) {
  const response = await fetch(`/api/bookings/${id}`, { method: "DELETE" });

  if (!response.ok) {
    const result = await response.json();
    throw new Error(result.error || "Could not cancel booking");
  }
}