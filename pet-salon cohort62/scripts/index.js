
// Object literal for the salon
const salon = {
  name: "",
  phone: "123-456-7890",
  address: {
    street: "123 Pet Lane",
    city: "Venus",
    state: "TX",
    zipcode: "76084",
  },
  hours: {
    open: "9:00 AM",
    close: "6:00 PM"
  }
};

// Display salon info on the page
document.getElementById("salon-info").innerHTML = `
  <div class="card shadow-sm mb-4">
    <div class="card-body">
      <h2 class="card-title">${salon.name}</h2>
      <p>${salon.address.street}, ${salon.address.city}, ${salon.address.state} ${salon.address.zipcode}</p>
      <p><strong>Phone:</strong> ${salon.phone}</p>
      <p><strong>Hours:</strong> ${salon.hours.open} – ${salon.hours.close}</p>
    </div>
  </div>
  
  `