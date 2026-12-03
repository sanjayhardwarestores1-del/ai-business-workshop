export const WORKSHOP_EVENT = {
  name: "AI BUSINESS WORKSHOP — SESSION 03",
  date: "Monday, 21 December 2026",
  dateShort: "21 December 2026",
  dateDay: "Monday",
  time: "4:00 PM – 6:00 PM",
  timeShort: "4 PM – 6 PM",
  venue: "Okiro, Shankar Nagar, Raipur, Chhattisgarh, India",
  coffeeNote: "Coffee will be provided during the workshop.",
  fee: 799,
  organizer: "Himanshu Dodani",
  contactNumber: "+917471168310",
} as const;

export const WHATSAPP_MESSAGE = "Hi, I want you to register for the upcoming AI workshop.";
export const WHATSAPP_REGISTRATION_URL = `https://wa.me/917471168310?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
export const MAPS_DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=Okiro%2C%20Shankar%20Nagar%2C%20Raipur%2C%20Chhattisgarh%2C%20India";