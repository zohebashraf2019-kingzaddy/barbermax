/* =========================================================
   MAXWELL'S BARBERSHOP — SITE DATA
   Edit this file to update barbers, gallery and reviews.
   ========================================================= */

/* Shop-wide booking page (Resurva). Each barber has their own
   `booking` field — swap in their personal Resurva link
   (e.g. https://maxwellsbarbershop.resurva.com/book?staff=XXXX)
   when you have it. Until then it falls back to the shop page. */
const SHOP_BOOKING = "https://maxwellsbarbershop.resurva.com/book";

/* BARBERS
   - photo: drop a headshot in images/barbers/ and set the path
     (e.g. "images/barbers/pat.jpg"). Leave "" to show the monogram.
   - instagram: personal handle URL, or "" to hide.
   - bio: DRAFT copy — replace with each barber's own words. */
const BARBERS = [
  {
    id: "pat",
    name: "Pat Sutton",
    chair: "I",
    title: "Barber",
    specialties: ["Classic Cuts", "Tapers", "Razor Shaves"],
    bio: "Pat keeps it the Maxwell's way — no frills, no BS, just a clean, honest haircut and good conversation while you're in the chair. Come in with an idea or come in with nothing; you'll leave looking sharp.",
    photo: "images/barbers/pat.jpg",
    instagram: "",
    booking: SHOP_BOOKING
  },
  {
    id: "steven",
    name: "Steven Moseley",
    chair: "II",
    title: "Barber",
    specialties: ["Fades", "Beard Work", "Line-ups"],
    bio: "Steven takes his time on the details — the blend, the line, the finish. Book in for a fade or a full beard clean-up and expect a cut that still looks right two weeks later.",
    photo: "images/barbers/steven.jpg",
    instagram: "",
    booking: SHOP_BOOKING
  },
  {
    id: "jessee",
    name: "Jessee Buck",
    chair: "III",
    title: "Barber",
    specialties: ["Scissor Work", "Textured Crops", "Tapers"],
    bio: "Jessee is at home with scissors and texture — crops, longer tops and everyday cuts with a little personality. Laid back in the chair, precise with the shears.",
    photo: "images/barbers/jessee.jpg",
    instagram: "",
    booking: SHOP_BOOKING
  },
  {
    id: "jeromy",
    name: "Jeromy Ainsworth",
    chair: "IV",
    title: "Barber",
    specialties: ["Classic Cuts", "Slick Backs", "Hot Towel Shaves"],
    bio: "A name Reno regulars bring up when someone asks where to get a good cut. Jeromy does the classics properly — side parts, slick backs and hot towel straight razor shaves.",
    photo: "images/barbers/jeromy.jpg",
    instagram: "",
    booking: SHOP_BOOKING
  },
  {
    id: "dustin",
    name: "Dustin Gregg",
    chair: "V",
    title: "Barber",
    specialties: ["Fades", "Pompadours", "Beard Trims"],
    bio: "Dustin brings old school structure to modern shapes — tight fades underneath, volume up top, beard squared away. Sit back, he's got it.",
    photo: "images/barbers/dustin.jpg",
    instagram: "",
    booking: SHOP_BOOKING
  },
  {
    id: "josh",
    name: "Josh Grassini",
    chair: "VI",
    title: "Barber",
    specialties: ["Custom Cuts", "Tapers", "Beard Trims"],
    bio: "Friendly, patient and makes sure you walk out with exactly what you came in for. Josh takes his time on every cut — that's why his clients keep coming back.",
    photo: "images/barbers/josh.jpg",
    instagram: "",
    booking: SHOP_BOOKING
  }
];

/* GALLERY — category: cuts | classic | shop | crew
   size: "" | "tall" | "wide" (controls the masonry tile) */
const GALLERY = [
  { src: "images/gallery/taper-pompadour.jpg",   alt: "Low taper with a full pompadour",               caption: "Low taper · Pompadour",          category: "cuts",    size: "tall" },
  { src: "images/gallery/halloween-crew.jpg",    alt: "Maxwell's barbers in Halloween costumes outside the shop", caption: "Halloween on 2nd Street", category: "crew", size: "wide" },
  { src: "images/gallery/crop-hard-part.jpg",    alt: "Textured crop with skin fade and hard part",   caption: "Textured crop · Hard part",      category: "cuts",    size: "" },
  { src: "images/gallery/slick-back-beard.jpg",  alt: "Classic slick back with full beard",           caption: "Slick back · Beard trim",        category: "classic", size: "tall" },
  { src: "images/storefront.jpg",                alt: "Maxwell's Barbershop storefront at 2nd & Park", caption: "595 E 2nd St",                   category: "shop",    size: "wide" },
  { src: "images/gallery/low-taper-textured.jpg",alt: "Low taper with textured top",                  caption: "Low taper · Textured top",       category: "cuts",    size: "tall" },
  { src: "images/gallery/side-part-taper.jpg",   alt: "Side part with mid taper",                     caption: "Side part · Mid taper",          category: "cuts",    size: "" },
  { src: "images/gallery/slick-back-2026.jpg",   alt: "Classic slick back, 2026",                     caption: "The slick back · 2026",          category: "classic", size: "" },
  { src: "images/hero.jpg",                      alt: "Barber working clipper over comb",             caption: "Clipper over comb",              category: "shop",    size: "wide" },
  { src: "images/gallery/slick-back-2013.jpg",   alt: "Classic slick back, 2013",                     caption: "The slick back · 2013",          category: "classic", size: "" },
  { src: "images/crew.jpg",                      alt: "The Maxwell's crew outside the shop",          caption: "The crew",                       category: "crew",    size: "tall" },
  { src: "images/interior-panorama.jpg",         alt: "Panoramic view inside the shop",               caption: "Inside Maxwell's",               category: "shop",    size: "wide" }
];

/* REVIEWS — from the shop's Facebook recommendations.
   Add more from https://www.facebook.com/MaxwellsReno/reviews */
const REVIEWS = [
  {
    name: "Mike C.",
    source: "Facebook",
    date: "October 2020",
    text: "Best haircut in Reno. Not only will you look on point when you leave but they are experts in giving a cut that looks right as it grows out. I've had my haircut three times and all three have been better than expectations. Only wish I had found this place earlier."
  },
  {
    name: "Jake M.",
    source: "Facebook",
    date: "February 2022",
    tag: "Great haircuts",
    text: "Josh was friendly and took his time to make sure I got what I was looking for, will be back."
  },
  {
    name: "Dylan R.",
    source: "Facebook",
    date: "March 2020",
    text: "Saturdays for the boys. The environment is laid back and chill. Always look forward to getting a fresh cut."
  },
  {
    name: "Jackie R.",
    source: "Facebook",
    date: "July 2020",
    tag: "Affordable haircuts",
    text: "Awesome guys here. Kids loved it — they no longer have to get their hair done at a girl salon lol."
  }
];
