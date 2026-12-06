// my-bookings.js
//
// Renders the list of bookings on my-bookings.html and lets the
// user cancel a booking.

async function renderBookings() {
  const container = document.getElementById("bookings-list");

  const bookings = await getBookings();
  const rooms = await getRooms();

  if (bookings.length === 0) {
    container.innerHTML = "<p>You have no bookings yet.</p>";
    return;
  }

  container.innerHTML = bookings
    .map((booking) => {
      const room = rooms.find((r) => r.id === booking.roomId);
      const roomName = room ? room.name : booking.roomId;

      return `
        <div class="booking-item">
          <h3>${roomName}</h3>
          <p><strong>Club:</strong> ${booking.clubName}</p>
          <p><strong>Date:</strong> ${booking.date}</p>
          <p><strong>Time:</strong> ${booking.startTime} - ${booking.endTime}</p>
          <p><strong>Purpose:</strong> ${booking.purpose}</p>
          <button class="cancel-btn" data-id="${booking.id}">Cancel</button>
        </div>
      `;
    })
    .join("");

  container.querySelectorAll(".cancel-btn").forEach((button) => {
    button.addEventListener("click", () => handleCancelClick(button.dataset.id));
  });
}

async function handleCancelClick(bookingId) {
  await deleteBooking(bookingId);
  await renderBookings();
}

document.addEventListener("DOMContentLoaded", renderBookings);