// api.js
//
// This file is the ONLY place that talks to the backend.
// rooms.js / booking.js / my-bookings.js all call the functions below -
// they never use fetch() directly. This keeps things organized and
// makes Stage 3 (integration) simple: you only edit this one file.
//
// STAGE 1 (Frontend only, no backend yet):
//   Leave this file as-is. The functions below return hardcoded
//   "mock" data so you can build and style your pages first.
//
// STAGE 3 (Integration):
//   Replace the body of each function with a real fetch() call to
//   your Express server, started with "npm start" at http://localhost:3000.
//   Examples are shown in the comments below each function.

// ---------- Mock data used only in Stage 1 ----------
const MOCK_ROOMS = [
  {
    id: "r1",
    name: "Bayou City Room",
    capacity: 12,
    equipment: ["Projector", "Whiteboard", "Conference Phone"],
    foodAllowed: true,
  },
  {
    id: "r2",
    name: "Cullen Room",
    capacity: 8,
    equipment: ["TV Screen", "Whiteboard"],
    foodAllowed: false,
  },
];

let MOCK_BOOKINGS = [
  {
    id: "1",
    roomId: "r1",
    clubName: "Chess Club",
    date: "2026-12-10",
    startTime: "14:00",
    endTime: "15:00",
    purpose: "Weekly meeting",
  },
  {
    id: "2",
    roomId: "r2",
    clubName: "Coding Club",
    date: "2026-12-12",
    startTime: "17:00",
    endTime: "18:30",
    purpose: "Project workshop",
  },
];

// ---------- Rooms ----------

async function getRooms() {
  // STAGE 1 (current):
  return MOCK_ROOMS;

  // STAGE 3: replace the line above with:
  // const response = await fetch("/api/rooms");
  // return await response.json();
}

async function getRoomById(id) {
  // STAGE 1 (current):
  return MOCK_ROOMS.find((room) => room.id === id);

  // STAGE 3: replace the two lines above with:
  // const response = await fetch(`/api/rooms/${id}`);
  // return await response.json();
}

// ---------- Bookings ----------

async function getBookings() {
  return MOCK_BOOKINGS;

  // STAGE 3: replace the line above with:
  // const response = await fetch("/api/bookings");
  // return await response.json();
}

async function createBooking(bookingData) {
  const newBooking = { id: String(Date.now()), ...bookingData };
  MOCK_BOOKINGS.push(newBooking);
  return newBooking;

  // STAGE 3: replace the lines above with:
  // const response = await fetch("/api/bookings", {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify(bookingData),
  // });
  // return await response.json();
}

async function deleteBooking(id) {
  MOCK_BOOKINGS = MOCK_BOOKINGS.filter((booking) => booking.id !== id);

  // STAGE 3: replace the line above with:
  // await fetch(`/api/bookings/${id}`, { method: "DELETE" });
}