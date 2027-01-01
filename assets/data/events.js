/*
  THE FOURTH ROOM: EVENTS LIST
  ============================
  This is the only file you need to edit to add an event.

  How to add one (you can do this on github.com):
    1. Open this file on GitHub and click the pencil icon (Edit).
    2. Copy the example block below, paste it inside the [ ] brackets, and fill it in.
    3. Click "Commit changes". The website updates about 2 minutes later.

  The page works out by itself which events are upcoming and which are past, using the date.

  Fields:
    title        Name of the event (required)
    date         The day, written as "YYYY-MM-DD", for example "2026-11-15" (required)
    until        For an event that runs over several days: the last day, "YYYY-MM-DD"
                 (optional). It stays listed as upcoming until that day.
    start, end   Times, for example "6:00 PM" and "8:00 PM" (optional)
    description  One or two sentences about it (required)
    price        For example "Free" or "₹500" (optional)
    host         Who's running it (optional)
    link         Where people sign up: a WhatsApp, Instagram or ticket link (optional)
    linkText     Words on the sign-up button, for example "Register now" (optional,
                 "Save a spot" if left out)
    video        An Instagram reel link about the event, shown in its card (optional)
    readLink     A link to a Journal post about it, shown as a text link (optional)
    readText     Words on that link (optional)
    moreLink     A second button, for example the host's Instagram page (optional)
    moreText     Words on that second button (optional, "More info" if left out)
    qr           A QR code picture for signing up, uploaded to img/events/ (optional)
    image        A photo. Upload it to the img/events/ folder and put its path here,
                 for example "img/events/origami-nov.jpg" (optional)
    images       Several posters instead of one, in square brackets, for example
                 ["img/events/a.jpg", "img/events/b.jpg"]. The first one shows large and
                 visitors tap the small ones to swap (optional, use instead of image)
    popup        The home page pops up the next upcoming event (its first poster, date
                 and sign-up button) once for each visitor. Add  popup: false  to an
                 event to leave it out of the popup (optional)

  Example to copy (keep the curly brackets and put a comma after the closing one):

    {
      title: "Origami afternoon",
      date: "2026-11-15",
      start: "4:00 PM",
      end: "6:00 PM",
      description: "Paper, patience and lots of folding. Good for kids and grown-ups together.",
      price: "₹300",
      host: "The Fourth Room",
      link: "https://wa.me/919840254762",
      image: "img/events/origami-nov.jpg"
    },
*/

window.FOURTH_ROOM_EVENTS = [

  {
    title: "The Moon, with bun butter jam: now with Jupiter",
    date: "2027-01-17",
    until: "2027-01-24",
    start: "7:00 PM",
    end: "10:00 PM",
    description: "The Moon is back, and this time Jupiter is coming too. Look through a real telescope at the Moon's craters, then find Jupiter and count its four moons. Games, tea and bun butter jam in between. Only 20 spots each evening. One child under 10 comes free with each ticket. To book, WhatsApp 98945 67436 and pay by GPay to the same number. If clouds cancel the show, you get a full refund.",
    price: "₹300 a person",
    host: "Moon Show Chennai",
    link: "https://wa.me/919894567436?text=Hi%2C%20I%27d%20like%20to%20book%20the%20Moon%20Show%20at%20The%20Fourth%20Room",
    linkText: "Book on WhatsApp",
    moreLink: "https://www.instagram.com/moon_show_chennai/",
    moreText: "More on Instagram",
    video: "https://www.instagram.com/reel/DhYTtUISw73/",
    readLink: "blog/moon-stories-and-facts.html",
    readText: "Read: moon stories and fun facts before you come →",
    image: "img/events/moon-show-jupiter-jan-2027.jpg"
  },

  {
    title: "The Moon, with bun butter jam: telescope evenings",
    date: "2026-12-22",
    until: "2026-12-27",
    start: "6:00 PM",
    description: "Have you ever seen the Moon through a telescope? Not a photo, not a reel: the real one, craters and all. Bring your kids, family and friends for an evening of sky gazing and games, with tea and bun butter jam. Every evening at 6 PM, gates open 5:45 PM.",
    price: "Tickets from ₹300",
    host: "The Fourth Room",
    link: "https://link.district.in/DSTRKT/dn27xtd4",
    linkText: "Book tickets",
    image: "img/events/moon-telescope-bun-butter-jam.jpg"
  },

  {
    title: "Kadhaipoma: a listening circle for women",
    date: "2026-11-14",
    start: "4:00 PM",
    end: "7:00 PM",
    description: "A safe space to be heard, without being judged or fixed. A grounding practice, a poem and quiet reflective writing, pair sharing, a full listening circle, a body-based coping skill, gratitude sharing, a small gift and refreshments. No advice. No fixing. Just listening. Women only, limited seats.",
    price: "₹826 all inclusive",
    host: "Viruthi (Flourishing Families)",
    link: "https://klippme.com/viruthi/kadhaipoma-chapter-two-2",
    linkText: "Register and book",
    qr: "img/events/kadhaipoma-register-qr.png",
    images: [
      "img/events/kadhaipoma-1-phones-down.jpg",
      "img/events/kadhaipoma-2-unmute-yourself.jpg",
      "img/events/kadhaipoma-3-seen-heard.jpg"
    ]
  },

];
