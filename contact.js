const contacts = {
  "whatsapp": "",
  "telefono": "+50583976515",
  "correo": "jasson.pilarte20@gmail.com",
  "facebook": "https://www.facebook.com/Autoclean23/",
  "instagram": "",
  "messenger": "",
  "tiktok": "",
  "map": "https://www.google.com/maps/dir/?api=1&destination=12.067431248,-86.213345728",
  "guia": "https://www.autos1000.com/NI/Managua/1670419819874782/Autolavado-%26-Lubricentro-Eduardo-KM-12%2C5"
};
document.querySelectorAll('[data-contact]').forEach(link => {
  const value = contacts[link.dataset.contact];
  if (!value) return;
  link.href = {telefono:'tel:',correo:'mailto:'}[link.dataset.contact]?.concat(value) || value;
  link.hidden = false;
});
