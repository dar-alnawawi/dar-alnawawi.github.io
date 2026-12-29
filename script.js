
// ================================================

const LINKS = {
  facebook: "https://www.facebook.com/share/1DRQ2UMSS1/?mibextid=wwXIfr", // Facebook page link
  whatsapp: "https://whatsapp.com/channel/0029Vb8uf5R9Bb5ukqJ4xA05", // WhatsApp link
  map: "https://maps.app.goo.gl/SefdMANC79s1CPY26", // Google Maps link
};

const ADDRESS = "حلب - حلب الجديدة، ملحق جامع السيدة نفيسة"; // full address


// ================================================
// 2. Show the address and connect the links
// ================================================

document.getElementById("address").textContent = ADDRESS;

// tapping the phone number opens the same WhatsApp chat


for (const [id, url] of Object.entries(LINKS)) {
  const button = document.getElementById(id);

  if (url) {
    button.href = url;
  } else {
    // no link yet: show "link coming soon"
    button.addEventListener("click", () => {
      document.getElementById("soon").textContent = "سيضاف الرابط قريباً";
    });
  }
}

// ================================================
// 3. Phone menu (open and close)
// ================================================

const menu = document.getElementById("menu");
const links = document.getElementById("links");

function setMenu(open) {
  links.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
}

// the button opens and closes the menu
menu.addEventListener("click", () => {
  setMenu(!links.classList.contains("open"));
});

// choosing a link closes the menu
links.addEventListener("click", () => setMenu(false));
