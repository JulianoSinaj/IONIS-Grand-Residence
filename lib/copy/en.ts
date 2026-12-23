/**
 * Every word on the site, in English. The other languages have the same shape,
 * checked by TypeScript and `npm run copy`.
 *
 * `Halves` is a heading: roman, then italic. `{name}` is filled in by the code
 * and must stay in every translation.
 */
export type Halves = [roman: string, italic: string];
export type Counted = { none: string; one: string; many: string };
type Shot = { name: string; place: string; note: string; alt: string };
type Item = { name: string; place: string; about: string };
/** A legal document. The first sentence of a clause, `gist`, is the one that matters. */
type LegalRow = { term: string; text: string; law?: string };
export type Legal = {
  title: Halves;
  alt: string;
  heading: Halves;
  lead: string;
  /** `rows` are named entries, ruled off from each other, between the gist and the text. */
  clauses: { id: string; title: string; gist: string; rows?: LegalRow[]; text: string[] }[];
};
type Topic = { id: string; label: string; entries: { q: string; a: string }[] };

const halves = (roman: string, italic: string): Halves => [roman, italic];

export const en = {
  meta: {
    title: "The Ionis Grand | 29-Story Luxury Waterfront Residences & Hotel in Vlora",
    description:
      "The Ionis Grand by XDGA: residences and a five-star hotel in 29 stories by the sea in Vlora, Albania, between the marina and the Old Beach Park.",
    building:
      "{stories}-story waterfront residences and five-star hotel between Vlora Marina and the Old Beach Park in Vlora, Albania, facing the Ionian Sea. Designed by XDGA, Xaveer De Geyter Architects.",
    floors: "Number of floors",
    architect: "Architect",
    share: "The Ionis Grand, a 29-story tower on the Vlora waterfront, lit at night and crossed by a thin gold line",
    pages: {
      residences: {
        title: "Residences for sale",
        description:
          "Walk all 29 stories of The Ionis Grand in Vlora, open the plan of each floor and ask for the dossier of a residence or sky penthouse.",
      },
      amenities: {
        title: "Amenities and services",
        description:
          "One day at The Ionis Grand in Vlora: covered parking, a fitness room over the marina, a restaurant, a roof lounge, a spa and an infinity pool facing the sea.",
      },
      contact: {
        title: "Contact",
        description:
          "Ask the residence team of The Ionis Grand for a private viewing in Vlora, a call, or the dossier of a residence.",
      },
      faq: {
        title: "Questions",
        description:
          "Where The Ionis Grand stands, who designed it, what is on each of its 29 floors, which residences there are and how to ask for a private dossier.",
      },
      refund: {
        title: "Refund policy",
        description:
          "How deposits, cancellations, changes and refunds work at The Ionis Grand in Vlora, for hotel stays and for residence inquiry deposits.",
      },
      terms: {
        title: "Terms and conditions",
        description:
          "The terms for using the website of The Ionis Grand: what its renders, plans, prices and availability mean, how inquiries work, and the law that applies.",
      },
      privacy: {
        title: "Privacy policy",
        description:
          "What The Ionis Grand website collects when you write to us, why, how long we keep it, who handles it, and how to see, move or delete your details.",
      },
      cookiePolicy: {
        title: "Cookie policy",
        description:
          "What the website of The Ionis Grand keeps in your browser, what each entry is for, how long it stays, and how to change your choice.",
      },
      accessibility: {
        title: "Accessibility",
        description:
          "How The Ionis Grand website works with a keyboard, a screen reader, larger text and less motion, what is still missing, and how to tell us.",
      },
    },
  },

  shell: {
    skip: "Skip to content",
    primary: "Primary",
    toHome: "The Ionis Grand, home",
    toTop: "The Ionis Grand, back to top",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menu: "Menu",
    home: "Home",
    residences: "Residences",
    amenities: "Amenities",
    contact: "Contact",
    faq: "Questions",
    call: "Call us",
    /** Read aloud for the menu’s WhatsApp link. */
    chat: "WhatsApp: message the residence team",
    place: "Vlora Waterfront · Ionian Sea",
    language: "Language",
    legal: "Policies",
    refund: "Refund policy",
    terms: "Terms and conditions",
    privacy: "Privacy policy",
    cookiePolicy: "Cookie policy",
    accessibility: "Accessibility",
    /** At the foot of every page. What it means in full: the terms. */
    illustrative:
      "Pictures, films, plans, areas, views and availability on this site are illustrative, and the project and its services may change. Only a signed contract is binding.",
    /** On every picture of the building: `RenderNote`. */
    impression: "Artist’s impression",
    /** The company's registered details. The values are in `siteConfig.legal`. */
    rights: "All rights reserved.",
    company: {
      title: "Business details",
      name: "Company",
      taxId: "Tax number (NIPT)",
      address: "Registered address",
      email: "Email",
      phone: "Phone",
    },
  },

  /** The consent band, its settings, and the button at the foot of every page. */
  cookies: {
    label: "Cookies",
    text: "We store only what the site needs to run. With your permission, we would also measure visits and our advertising.",
    accept: "Accept All",
    reject: "Reject Non-Essential",
    customize: "Customize",
    settings: "Cookie Settings",
    policy: "Cookie Policy",
    title: halves("Your privacy, ", "your choice."),
    necessary: { name: "Strictly necessary", about: "Remembers your language and this choice." },
    always: "Always on",
    analytics: { name: "Analytics", about: "Shows us which pages are read, so we can make them better." },
    marketing: { name: "Marketing", about: "Measures our advertising and lets us show you The Ionis Grand on other sites." },
    save: "Save choices",
    close: "Close cookie settings",
  },

  hero: {
    alt: "The white terraces of The Ionis Grand above its pool deck, with Vlora Marina and the Ionian Sea beyond",
    /** The home film, for screen readers: it shows more than the still in `alt`. Rewrite it with the film. */
    film: "Film: through the entrance and the marble lobby of The Ionis Grand, then out to the pool deck and the sea",
    line: halves("Sculpted by ", "Light & Sea"),
  },

  story: {
    title: halves("Every floor ", "is a horizon"),
    alt: "A family walking hand in hand along the promenade toward the three towers of The Ionis Grand",
    lead: "However high you stand, the sea meets the sky at eye level. {floors} floors of white terraces are drawn around that line.",
    floors: "Twenty-nine",
    ground:
      "At the ground it begins with a water garden, a brass plate, and a lobby in walnut and grey marble. Above it come the suites of a five-star hotel, then the private residences, and the sky penthouses on the top two levels.",
    height:
      "The higher the floor, the further the line moves out. From level {level} the horizon is about {near} km away, and from the penthouses about {far} km. Closer in, Vlora Marina lies on one side of the building and the Old Beach Park on the other.",
  },

  strip: [
    "29 Stories",
    "Architecture by XDGA",
    "Vlora Marina",
    "Five-Star Hotel",
    "Vlora Waterfront",
    "Old Beach Park",
  ],

  teaser: {
    eyebrow: "Residences for sale",
    title: halves("Choose a floor, ", "then the view."),
    lead: "Homes drawn around light, a terrace and the view. Walk the floors, take your time, and see which one feels like yours.",
    alt: "The three towers of The Ionis Grand above a garden of pines, agaves and flowers beside the promenade",
    residences: "Residence levels",
    penthouses: "Sky penthouses",
    stories: "Stories over the marina",
    more: "Explore the residences",
  },

  gallery: {
    pause: "Pause the pictures",
    play: "Play the pictures",
    amenities: {
      eyebrow: "Amenities",
      title: halves("Your day, ", "under one roof."),
      lead: "Swim, train, dine and unwind without leaving the building. The shared spaces run from a spa below ground to a lounge in the open air of the roof.",
      more: "Spend a day here",
    },
    interiors: {
      eyebrow: "Inside the residences",
      title: halves("Rooms that ", "look out to sea."),
      lead: "Wake to the first light on the water and fall asleep to the lamps of the marina. In between: pale stone, warm walnut, and rooms with eyes only for the sea.",
    },
  },

  shots: {
    living: { name: "Living room", place: "Morning", note: "The first light finds the sofa, and the terrace calls you out.", alt: "A cream living room with floor to ceiling glass opening to a terrace and the sea" },
    "penthouse-evening": { name: "Evening salon", place: "Dusk", note: "The marina lights up below, and the evening is in no hurry.", alt: "A lit living room at dusk, its glass wall over the yachts in the marina" },
    bedroom: { name: "Bedroom", place: "Corner aspect", note: "The city on one side, the shore on the other. Your dreams in between.", alt: "A bedroom with glass on two sides looking over the city and the shore" },
    bathroom: { name: "Bathroom", place: "Sea side", note: "A bath facing the sea, and no good reason to get out.", alt: "A freestanding bath before a wall of glass and the open sea" },
    wardrobe: { name: "Dressing room", place: "Private", note: "Walnut shelves in soft light, where every good evening begins.", alt: "A walnut wardrobe with lit glass doors" },
    spa: { name: "Spa", place: "Level −4", note: "An indoor pool and steam rooms, lined in walnut and marble.", alt: "A guest in a white robe resting beside the indoor pool of the walnut-panelled spa, the steam rooms behind" },
    gym: { name: "Fitness", place: "Sea view", note: "A training room behind a glass wall over the marina.", alt: "A woman on a treadmill, in a row of machines along a glass wall over the sea" },
    "pool-sunset": { name: "Infinity pool", place: "Sunset", note: "Curtained cabanas along the water, facing the sea.", alt: "The infinity pool at sunset, its curtained cabanas lit and the sea gone gold" },
    restaurant: { name: "Restaurant", place: "Over the marina", note: "Window tables above the yachts, with a bar at the back.", alt: "The dining room with tables along tall windows over the sea" },
    "roof-lounge": { name: "Roof lounge", place: "Open air", note: "Sofas and planted terraces above the city.", alt: "Sofas and tables on a planted roof terrace above the city" },
  } satisfies Record<string, Shot>,

  towers: {
    title: halves("Three towers ", "by Xaveer De Geyter Architects"),
    alt: "The Ionis Grand above the beach at dusk, its lights reflected in the bay",
  },

  world: {
    eyebrow: "Day & night · Vlora Marina",
    title: halves("The same shore, ", "twelve hours apart."),
    copy: "By day, the sea calls you out. By night, the lights call you home.",
    views: "Two views of the shore",
    city: "Vlora",
    switch: "Midnight light",
    day: "Daylight",
    night: "Midnight",
    pool: {
      name: "Pool & marina",
      place: "Level 02 terrace",
      day: "The infinity pool of The Ionis Grand in daylight: a swimmer at the glass edge, a curtained cabana and the open Ionian Sea",
      night: "The same terrace after dark: guests in a lit cabana beside the glowing pool, yachts behind",
    },
    promenade: {
      name: "Promenade",
      place: "Vlora waterfront",
      day: "The Vlora waterfront promenade at midday, curving between pines and a pale beach",
      night: "The Vlora waterfront promenade at night under a crescent moon, its path lit from the lamps",
    },
  },

  faqTeaser: {
    eyebrow: "Questions",
    title: halves("More questions ", "about The Ionis Grand?"),
    copy: "Where it stands, what is planned, how buying works: the answers we can give today, in plain words.",
    more: "Read the answers",
  },

  residences: {
    eyebrow: "Residences for sale",
    title: halves("29 stories. ", "Pick yours."),
    alt: "The white facade of The Ionis Grand by day, floor above floor of furnished rooms behind full-height windows and linen curtains",
    homes: halves("Your home is waiting, ", "above the sea."),
    note: "Interior areas, without the terrace. They are illustrative: your contract sets the final figures.",
    oneBedroom: "One bedroom, and a study of your own",
    threeBedrooms: "Three bedrooms, on the corner of the horizon",
    fourBedrooms: "Four-bedroom penthouse, next door to the sky",
    levels: "Levels {from}–{to}",
    /** Read aloud: two homes share the same levels, so the link also names its floor. */
    levelLink: "{levels}: see level {level} in the tower",
    roof: halves("The roof lounge ", "high above the bay"),
    roofAlt: "A sunny roof terrace with sofas and marble tables, the sea, the Vlora shore and the mountains beyond",
  },

  inclusions: {
    title: halves("What is planned ", "for every residence."),
    foot: "This is what the project intends. What your residence includes, from finishes to parking, is set by the signed contract.",
    items: {
      view: "Living rooms turned toward the sea, so that the day can begin with it.",
      terrace: "A generous terrace, where summer dinners forget to end.",
      standard: "Materials you can feel by hand: pale stone, walnut and careful detailing.",
      plan: "Rooms where life flows freely, and sleep keeps its quiet.",
      parking: "Three covered levels beneath the tower, where a car can rest in the shade.",
      security: "Someone stays awake, day and night, so that you can sleep.",
      lift: "From your car to your floor in a single ride.",
      pool: "A pool that spills into the sea, a spa to slow you down, a gym to wake you up.",
      table: "Dinner over the marina, then a glass on the roof, under the stars.",
      marina: "Step outside, and you are among yachts, promenade and sea.",
    },
  },

  deck: {
    title: halves("Choose your ", "altitude"),
    hint: "How high would you like to wake up? Slide the gold marker or pick a floor of the tower. Or begin with one part of it:",
    enter: "Enter Floorplate",
    towerAlt:
      "Elevation of The Ionis Grand at night: a slender white 29-story tower of curved balconies over a double-height glass lobby, under a wave-shaped crown",
    level: "Level",
    chosen: "Chosen level",
    height: "Height",
    view: "View",
    viewOf: "Marina and Ionian Sea",
    homes: "Homes",
    /** Short for "floor", beside the number on phones. */
    fl: "FL",
    /** Read aloud: the level, its height and its part of the building. */
    spoken: "Level {level}, {altitude} meters, {zone}",
    publicLevel: "Public level",
    /** Beside every available, reserved or sold mark, until the marks are real. */
    sample: "Sample availability",
    noHomes: "None, public level",
    available: { none: "None available", one: "{count} available", many: "{count} available" } satisfies Counted,
    availableOf: { none: "None of {total} available", one: "{count} of {total} available", many: "{count} of {total} available" } satisfies Counted,
    status: { available: "Available", reserved: "Reserved", sold: "Sold" },
    zonesLabel: "Zones",
    zones: {
      podium: { pill: "Podium", about: "Lobby and public rooms", name: "Grand Lobby & Podium", short: "Grand Lobby & Podium" },
      hotel: { pill: "Hotel", about: "Five-star corner and terrace suites", name: "The Ionis Hotel Suites", short: "Hotel Suites" },
      residences: { pill: "Residences", about: "One and three bedrooms", name: "Private Residences", short: "Sky Residences" },
      penthouse: { pill: "Penthouse", about: "Four bedrooms, two to a floor", name: "Sky Penthouse Collection", short: "Sky Penthouses" },
    },
    typology: {
      cornerSuite: "Corner suite",
      terraceSuite: "Terrace suite",
      threeBedroom: "Three-bedroom corner residence",
      oneBedroom: "One-bedroom residence with study",
      penthouse: "Four-bedroom sky penthouse",
    },
    /** Sixteen points, clockwise from north. */
    compass: "N NNE NE ENE E ESE SE SSE S SSW SW WSW W WNW NW NNW",
  },

  plan: {
    label: "Floorplate, level {level}. Plus and minus zoom, arrow keys pan.",
    back: "Back to the tower",
    note: "Illustrative layout.",
    units: "Dimensions in meters.",
    zoom: "Zoom",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    reset: "Reset view",
    change: "Change floor",
    /** On narrow screens only `up` and `down` show. */
    stepNoun: "Floor ",
    up: "Up",
    down: "Down",
    none: "No residences on this floor",
    onFloor: "Residences on this floor",
    sea: "Ionian Sea",
    close: "Close dossier",
    floor: "Floor",
    floorValue: "Level {level}, {zone}",
    altitude: "Altitude",
    openView: "About {spread}° of outlook toward the marina and the Ionian Sea, illustrative",
    layout: "Illustrative Layout",
    interior: "Interior",
    terrace: "Terrace",
    request: "Request Private Dossier",
    noOther: "No other floor has this layout available.",
    see: "See {code}, available",
    rooms: {
      living: "Living",
      master: "Master",
      bedroom: "Bedroom",
      kitchen: "Kitchen",
      foyer: "Foyer",
      bath: "Bath",
      study: "Study",
      liftHall: "Lift hall",
      salon: "Salon",
      room: "Room",
      greatRoom: "Great room",
      gallery: "Gallery",
      lobby: "Grand Lobby",
      concierge: "Concierge",
      lounge: "Lounge",
      bar: "Bar",
    },
  },

  amenities: {
    eyebrow: "Amenities and services",
    title: halves("One day at ", "The Ionis Grand"),
    alt: "The infinity pool at sunset, its curtained cabanas lit and the sea gone gold",
    end: halves("The day ends here ", "between the bar and the pool"),
    endAlt: "The pool deck at night: the bar, the tables, lit cabanas along the pool and the yachts of the marina behind",
  },

  day: {
    arrival: {
      label: "Arrival",
      title: halves("Leave the city behind, ", "you are home."),
      text: [
        "Slip beneath the tower and the noise of the street fades behind you. Your car rests on one of three covered levels, {levels}, and the lift takes you straight up to your floor.",
        "Or pause for a moment in the lobby: walnut, marble, warm light, and the day falls off your shoulders. Someone is watching over your night. Someone else has made sure your home is just as you love to find it.",
      ],
      far: "A black sedan on the polished floor of the covered parking, lit by a long line of light",
      near: "A resident waiting at three steel lifts set in walnut and grey marble",
    },
    morning: {
      label: "Morning",
      title: halves("Run beside ", "the water."),
      text: [
        "Run towards the horizon, with only glass between you and the sea. And when the yachts below start calling, answer them: the rest of the morning belongs to the water.",
      ],
      far: "A woman on a treadmill in front of a glass wall over the sea",
      near: "The shore and the towers seen from the open deck of a yacht",
    },
    noon: {
      label: "Noon",
      title: halves("Lunch, ", "then the roof."),
      text: [
        "A table by the glass, the yachts below, and nowhere else you need to be.",
        "Then let the roof lounge have the afternoon. Sink into a sofa among the plants, the city at one shoulder, the bay at the other, and lose track of time.",
      ],
      far: "The dining room, its set tables along tall windows over the sea",
      near: "Sofas and marble tables on a planted roof terrace above the city",
    },
    afternoon: {
      label: "Afternoon",
      title: halves("Four levels down, ", "still water."),
      text: [
        "Down here the world goes quiet. Warm steam, a pool without a ripple, a massage that finds every hour you have been carrying. You come back up lighter than you went down.",
      ],
      far: "A guest in a white robe resting beside the indoor pool of the spa",
      near: "",
    },
    evening: {
      label: "Evening",
      title: halves("The pool ", "after dark."),
      text: [
        "The sun goes, and the water begins to glow. Curtains fall, glasses meet, and the lamps of the marina come on one by one, as if they had been waiting for you.",
        "At the bar, under the open sky, the whole city is lights. Stay for one more.",
      ],
      far: "Champagne on ice beside a small lamp, in a curtained cabana by the pool",
      near: "Two guests in evening dress with their feet in the lit water of the pool",
    },
    /** The parking levels, kept on one line. */
    levels: "−1 to −3",
  },

  directory: {
    title: halves("A whole world, ", "one lift away."),
    items: {
      pool: { name: "Infinity pool", place: "Facing the sea", about: "Where your water meets the sea" },
      bar: { name: "Bar", place: "Open air", about: "The first glass, as the city lights up" },
      roof: { name: "Roof lounge", place: "Open air", about: "Lose track of time among the plants" },
      restaurant: { name: "Restaurant", place: "Over the marina", about: "A table where nobody hurries you" },
      fitness: { name: "Fitness room", place: "Over the marina", about: "Your heart races, the sea keeps time" },
      yachting: { name: "Yachting", place: "Vlora Marina", about: "From home to open water in a few steps" },
      hotel: { name: "The Ionis Hotel", place: "Levels 3 to 8", about: "Five stars, for guests who never want to leave" },
      lobby: { name: "Lobby", place: "Ground floor", about: "Walnut, marble and a warm welcome" },
      parking: { name: "Covered parking", place: "Levels −1 to −3", about: "From car to home, not a drop of rain" },
      spa: { name: "Spa", place: "Level −4", about: "Steam, massages and quiet" },
      housekeeping: { name: "Housekeeping", place: "Your home", about: "Come home to everything gleaming" },
      security: { name: "Security", place: "Whole building", about: "A calm that never sleeps" },
    } satisfies Record<string, Item>,
    foot: "Words only go so far. Come and feel the rest: viewings are by appointment, at the sales gallery on the Vlora waterfront.",
    more: "Arrange a viewing",
  },

  contact: {
    eyebrow: "Contact · Vlora Waterfront",
    title: halves("Request a ", "private viewing"),
    alt: "The lobby of The Ionis Grand: guests crossing the marble hall and a guest at the reception desk, under the house name on a walnut wall",
    formTitle: halves("Tell us your ", "interests."),
    formLead: "Describe the morning you dream of: how high, with what view, with whom beside you. We will look for the home that comes closest. We only need your name, your email and what interests you. The rest is optional.",
    formAlt: "A guest arriving at the entrance of The Ionis Grand, its name above the glass doors",
    meet: halves("Meet us in Vlora ", "viewings by appointment, beside the marina"),
    meetAlt:
      "Two guests at a marble bar in the evening with a host from The Ionis Grand, the bay and the lights of the city behind them",
    infoTitle: halves("Your view begins ", "with a hello."),
    infoLead: "Call, write or come by. The residence team will take it from there, with you.",
    gallery: "Sales gallery",
    address: "Vlora Waterfront, adjacent to Vlora Marina, Albania",
    time: "Time in Vlora",
    localTime: "Local time in Vlora",
    email: "Email",
    phone: "Phone",
    reel: "Watch the reel",
    soon: "Available soon",
  },

  /** Typed into the visitor’s WhatsApp, ready to send. */
  whatsapp: "Hello, Ionis Grand team! I am interested in the residences and would like more information.",

  form: {
    name: "Name",
    surname: "Surname",
    email: "Email address",
    phone: "Telephone",
    prefix: "Phone prefix",
    country: "Country of residence",
    interest: "I am interested in",
    message: "Message",
    optional: "optional",
    consent: "I have read the {privacy} and agree to the {terms}",
    privacy: "Privacy Policy",
    terms: "Terms & Conditions",
    send: "Send inquiry",
    sending: "Sending…",
    dossier: "I would like the dossier for Residence {code}.",
    thanks: "Thank you.",
    sent: "Your inquiry has reached the residence team. They will reply to {email}.",
    searchCountry: "Search country",
    searchPrefix: "Search country or code",
    noCountry: "No country found.",
    leaveEmpty: "Leave empty",
    interests: {
      Residence: "Residence",
      "Hotel suite": "Hotel suite",
      Investment: "Investment",
      "Something else": "Something else",
    },
    problems: {
      name: "Tell us your name, so the team knows who to ask for.",
      email: "Enter an email address, like name@example.com.",
      prefix: "Choose the prefix of your phone number.",
      phone: "Enter your phone number, digits only after the prefix.",
      interest: "Choose what you are interested in.",
      consent: "Check the box above to send your inquiry.",
      closed: "Inquiries are not open on this site yet, so nothing was sent.",
      failed: "The inquiry did not go through. Check your connection and send it again.",
    },
  },

  faq: {
    eyebrow: "Questions",
    title: halves("Before ", "you ask"),
    alt: "The Ionis Grand on the Vlora waterfront at dusk, the last sun caught in its windows and gold on the water",
    photo: "The Ionis Grand seen from below through the pines of the waterfront, against a clear sky",
    topicsLabel: "Topics",
    level: "Level {from}",
    levels: "Levels {from}–{to}",
    parkingLevels: "−1 to −3",
    parking: "Parking",
    spa: "Spa",
    unanswered: "Not answered here?",
    write: "Write to the residence team",
    topics: [
      {
        id: "building",
        label: "The building",
        entries: [
          { q: "Where does the tower stand?", a: "On the Vlora waterfront, between Vlora Marina and the Old Beach Park, with the Ionian Sea in front of it and the bay opening to the south-west." },
          { q: "Who designed the building?", a: "XDGA, Xaveer De Geyter Architects, a Belgian studio. Their design brings private residences, a five-star hotel and the shared spaces together in three attached towers by the sea." },
          { q: "What is on each level?", a: "{zones}" },
          { q: "How far can I see from my floor?", a: "The horizon moves with you. From level {level}, at {altitude}, the sea line is about {near} away. From the penthouses at level {top}, it is about {far}. Both are calculated from height alone, and the view differs from home to home." },
          { q: "What do residents share?", a: "An infinity pool terrace with cabanas over the sea, a roof lounge, a restaurant above the marina, a fitness room facing the water and a spa with an indoor pool on level −4." },
          { q: "Is there parking?", a: "Yes. Three levels below ground, −1 to −3, reached directly from the lifts. Whether a space comes with your residence is set by its contract." },
        ],
      },
      {
        id: "residences",
        label: "Residences",
        entries: [
          { q: "Which residences are there?", a: "Hotel suites on the lower levels, one-bedroom residences with a study and three-bedroom corner residences above them, and four-bedroom sky penthouses on the top two levels." },
          { q: "How is a hotel suite different from a residence?", a: "Hotel suites sit on levels 3 to 8 and belong to The Ionis Hotel, planned as a five-star hotel and subject to official classification. The residences, from level 9 upward, are private homes, with the penthouses at the top." },
          { q: "Are the residences finished when handed over?", a: "The interiors on this site are the studio’s renders of the intended finish. The specification and what is included are listed in each residence’s dossier, and set by the signed contract." },
          { q: "Can I see a residence in person?", a: "Yes, by appointment. Ask for a private viewing and the residence team will set a time at the sales gallery on the Vlora waterfront." },
          { q: "Are the plans and availability final?", a: "No. The plans and availability marks in the deck are illustrative, so you can see how the building is arranged. The dossier carries the current layouts and areas, and the residence team confirms what is open when you write. Only the signed contract is binding." },
        ],
      },
      {
        id: "buying",
        label: "Buying",
        entries: [
          { q: "Where are prices and payment plans?", a: "They are not published. They are sent privately, with the dossier for the residence you ask about." },
          { q: "Can I buy from abroad?", a: "Yes. Buyers from abroad are welcome, and the residence team explains each step and the documents needed, in writing, by phone or on WhatsApp, as you prefer. For legal and tax questions, take your own independent advice." },
          { q: "When is the building complete?", a: "The timeline is sent with the dossier, and the residence team keeps you informed at each stage. Its dates are estimates, unless your signed contract says otherwise." },
          { q: "How do I reserve a residence?", a: "Write to the residence team with the residence you want. They confirm whether it is open and explain how a reservation is made." },
          { q: "How do I ask for a dossier?", a: "Choose a residence in the deck and request its dossier, or write to the residence team from the contact page. Nothing is confirmed on screen until your message has actually reached the team." },
        ],
      },
    ] as Topic[],
  },

  /** /refund-policy. The figures in braces live in lib/refund.ts. */
  refund: {
    title: halves("If your plans ", "change"),
    alt: "A guest at the tall windows of a lit salon at dusk, looking out over the yachts in the marina",
    heading: halves("What comes back, ", "and when."),
    lead: "There are two deposits: one holds a hotel stay, the other holds a residence while you decide. Sending an inquiry costs nothing, and this site takes no bookings or payments.",
    draft: "Draft. The figures in brackets are awaiting confirmation, and these terms do not apply until they are set.",
    clauses: [
      {
        id: "hotel-deposit",
        title: "Hotel stays: the deposit",
        gist: "A deposit of {hotelDeposit} holds your suite.",
        text: [
          "Your stay at The Ionis Hotel is booked once we have confirmed it in writing and you have paid the deposit.",
          "The deposit is part of the price, not an extra charge. It comes off your final bill.",
        ],
      },
      {
        id: "hotel-cancel",
        title: "Hotel stays: cancelling",
        gist: "The earlier you tell us, the more comes back.",
        text: [
          "Up to {hotelFree} days before arrival: the whole deposit.",
          "After that, up to {hotelPartial} days before arrival: {hotelShare} of the deposit.",
          "Later than that, or if you do not arrive: nothing is refunded.",
          "The day your message reaches us is the day that counts.",
        ],
      },
      {
        id: "hotel-changes",
        title: "Hotel stays: changing your booking",
        gist: "Up to {hotelChange} days before arrival, a change is free.",
        text: [
          "You can move your dates or choose another suite, as long as it is open. Later than that, each change costs {hotelChangeFee}.",
          "The price is always the one for the new dates and the new suite.",
        ],
      },
      {
        id: "hotel-kept",
        title: "Hotel stays: what is not refunded",
        gist: "These are never refunded.",
        text: [
          "Bookings at a non-refundable rate. We tell you so before you pay.",
          "Nights you do not use because you arrive late or leave early.",
          "Services you have already had during your stay.",
        ],
      },
      {
        id: "residence-deposit",
        title: "Residences: the inquiry deposit",
        gist: "A deposit of {residenceDeposit} takes one residence off the market for {residenceHold} days.",
        text: [
          "Asking about a residence is free. You pay a deposit only if you want us to hold one for you, under a written agreement signed by both sides.",
          "If you go on to buy, the deposit counts toward the price.",
        ],
      },
      {
        id: "residence-cancel",
        title: "Residences: withdrawing",
        gist: "You can change your mind.",
        text: [
          "Within {residenceFree} days of paying: the whole deposit comes back.",
          "After that, while the hold lasts: the deposit comes back, less a fee of {residenceFee}.",
          "Once you sign the purchase contract, that contract decides what is refunded.",
        ],
      },
      {
        id: "residence-changes",
        title: "Residences: choosing another one",
        gist: "The deposit can move with you.",
        text: [
          "While the hold lasts, you can move your deposit to another residence that is still open. There is no charge, and the hold keeps its original end date.",
        ],
      },
      {
        id: "residence-kept",
        title: "Residences: what is not refunded",
        gist: "Two things are not returned.",
        text: [
          "The fee of {residenceFee}, once the first {residenceFree} days have passed.",
          "The whole deposit, if the hold ends and you have neither signed nor withdrawn.",
        ],
      },
      {
        id: "payment",
        title: "How a refund is paid",
        gist: "It goes back the way it came, within {refundDays} days.",
        text: [
          "Write to us with your name and the number of your booking or residence. We confirm in writing the day we received it, and the {refundDays} days start there.",
          "If we are the ones who cancel, the whole deposit comes back.",
          "If your booking confirmation or signed agreement says something different, it takes the place of this page. Nothing here limits the rights the law gives you.",
        ],
      },
    ],
  },

  /** Shared by every legal page. */
  legal: {
    updated: "Last updated {date}",
    contents: "Contents",
    ask: "Is something here unclear?",
    draft: "Draft template: a licensed attorney must review this text before launch.",
  },

  /** The heading of an address that leads nowhere. */
  missing: halves("This page ", "does not exist"),

  accessibility: {
    title: halves("Accessibility ", "statement"),
    alt: "The shore of Vlora at dusk, the lit city under the mountains and its lights on the water",
    heading: halves("The same view, ", "for everyone"),
    lead: "We want everyone to be able to read this website, find their way through it and write to us. This page says what works today, what does not yet, and how to reach us.",
    clauses: [
      {
        id: "standard",
        title: "The standard we follow",
        gist: "The Web Content Accessibility Guidelines (WCAG) 2.2, level AA.",
        text: ["The website meets this standard in part. The gaps we know of are listed below."],
      },
      {
        id: "works",
        title: "What works today",
        gist: "The pages are built to be used with a keyboard, by ear, with larger text or with less motion.",
        rows: [
          { term: "Keyboard", text: "Links, buttons, form fields and the floors of the tower can be reached and used without a mouse. A gold ring shows where you are, and the first press of Tab offers a way straight to the content." },
          { term: "Screen readers", text: "Each page has one main heading, chapters in order and named regions. Pictures are described. The tower speaks the chosen floor, its height and what is on it." },
          { term: "Larger text", text: "Zoomed to 200% in the browser, every page still fits the screen and nothing is cut away." },
          { term: "Less motion", text: "If your device asks for less motion, the films do not load and nothing slides or drifts." },
          { term: "Languages", text: "The website can be read in Albanian, English, Italian, French and Spanish." },
        ],
        text: [],
      },
      {
        id: "gaps",
        title: "What does not work yet",
        gist: "These are the gaps we know of.",
        rows: [
          { term: "Films", text: "The films at the top of the pages play by themselves, without sound, and have no pause button. Neither does the moving line of facts on the home page. The films stop once you scroll past them, and do not load if your device asks for less motion." },
          { term: "Floor plans", text: "The drawing of a floor is not described in words. The list of residences beside it gives the number, type and availability of each, and the dossier gives its areas and its view." },
          { term: "Testing", text: "The website has not yet been tested by people who use a screen reader every day." },
        ],
        text: [],
      },
      {
        id: "tested",
        title: "How we checked",
        gist: "We examined every page ourselves, at wide-screen and at phone size: with an automatic checker, axe-core, and by moving through it with the keyboard alone.",
        text: ["No outside organization has audited the website."],
      },
      {
        id: "contact",
        title: "Tell us what is in the way",
        gist: "Write to {email} or call {phone}.",
        text: ["Tell us which page it was and what happened. You can also ask us for anything on this website by email or by phone."],
      },
    ],
  } as Legal,

  terms: {
    title: halves("Terms ", "and conditions"),
    alt: "The bay of Vlora at night seen from above, the lights of the city curving along the dark sea",
    heading: halves("What you see here, ", "and what you sign."),
    lead: "This website introduces The Ionis Grand. It is not an offer, and nothing on it takes the place of a signed contract. By using it, you accept the terms below.",
    clauses: [
      {
        id: "company",
        title: "Business details",
        gist: "This website is run by {entity}. In these terms, “we” means that company.",
        text: [],
      },
      {
        id: "use",
        title: "Using this website",
        gist: "You are welcome to read, explore and share this site for your own personal use.",
        text: [
          "Please do not republish its content for commercial use, interfere with how it works, or send false or unlawful content through its form.",
          "Some links lead to services we do not run, such as WhatsApp and Instagram. Their own terms apply there.",
        ],
      },
      {
        id: "ownership",
        title: "Intellectual property",
        gist: "The name and logo of The Ionis Grand, and the text, renders, photographs, films, drawings and code on this site, belong to us or to those who let us use them.",
        text: [
          "You may link to any page. To copy, change, publish or sell anything from the site, ask us for written permission first.",
          "The building is designed by XDGA, Xaveer De Geyter Architects. Nothing here gives you a right to use that design.",
        ],
      },
      {
        id: "visuals",
        title: "Renders, plans and views",
        gist: "The pictures, films and plans on this site are illustrations. They show an intention, not the finished building.",
        text: [
          "Many of the images are computer renders. Finishes, furniture, planting, light and surroundings may differ from what is built, and the furniture shown is not included unless your contract says so.",
          "Floor plans, areas, heights and the drawing of the tower are illustrative and approximate. Distances to the horizon are calculated from height alone, and the view from a home may differ or change over time.",
          "The building, its shared spaces and its services may change during design, permitting and construction. Only the plans and specification attached to your signed contract are binding.",
        ],
      },
      {
        id: "prices",
        title: "Prices and availability",
        gist: "Prices are not published on this site. Prices and availability can change at any time, without notice.",
        text: [
          "The available, reserved and sold marks on the tower are examples, not a live record. The residence team confirms what is open when you write.",
          "Figures sent to you with a dossier are information, not an offer, until they are part of a signed contract. Taxes, notary fees and registration costs may apply on top.",
        ],
      },
      {
        id: "inquiries",
        title: "Inquiries, viewings and reservations",
        gist: "Sending an inquiry is free, and it commits neither you nor us to anything.",
        text: [
          "Please give details that are true and your own, so that the residence team can answer you.",
          "A viewing is booked once the residence team confirms the day and the time. If your plans change, tell us and we will look for another.",
          "This site takes no bookings, reservations or payments. A residence is reserved only by a written agreement signed by both sides, and bought only by a contract signed before a notary and registered, as Albanian law requires.",
        ],
      },
      {
        id: "liability",
        title: "Limitation of liability",
        gist: "We prepare this site with care, but we cannot promise that it is always complete, up to date, free of errors or online.",
        text: [
          "As far as the law allows, we are not liable for loss that comes from relying on this site alone, from an interruption, or from a site we link to. Before you decide to buy, read the documents and take your own legal, tax and financial advice.",
          "Nothing in these terms limits liability for intent or gross negligence, any other liability that the law does not let us limit, or the rights you have as a consumer.",
        ],
      },
      {
        id: "consumers",
        title: "Your rights as a consumer",
        gist: "If you deal with us as a private person, consumer law protects you, and nothing on this page takes that away.",
        text: [
          "In Albania this is Law No. 9902/2008 on Consumer Protection, as amended. In May 2027, Law No. 116/2026 takes its place.",
          "If one of these terms is unclear, the reading that favors you applies.",
          "You can send us a complaint in writing, by email or by post. You can also turn to the Consumer Protection Commission or, once the new law has set it up, to the National Agency for Consumer Protection.",
        ],
      },
      {
        id: "law",
        title: "Governing law",
        gist: "These terms are governed by the law of the Republic of Albania.",
        text: [
          "If something goes wrong, write to us first, so that we can try to settle it together. What we cannot settle goes to the competent courts of the Republic of Albania.",
          "If you are a consumer living in another country, you keep the protection that its law gives you and that no contract can take away. In the European Union, this can include bringing a case before the courts where you live.",
        ],
      },
      {
        id: "changes",
        title: "Changes and languages",
        gist: "We may update these terms. The date at the top of the page tells you which version you are reading.",
        text: [
          "The terms are published in several languages. If the versions differ, the Albanian text prevails.",
          "If one clause turns out to be invalid, the others still apply.",
        ],
      },
    ],
  } as Legal,

  privacy: {
    title: halves("Privacy ", "policy"),
    alt: "The Vlora waterfront promenade at night under a crescent moon, its path lit from the lamps",
    heading: halves("What we ask, ", "and why"),
    lead: "What this website learns about you, what it is used for, and how to have it changed or deleted.",
    clauses: [
      {
        id: "controller",
        title: "Who is responsible",
        gist: "{entity} decides how the details you share through this website are used, and answers for them. Sales gallery: {address}.",
        text: [
          "This policy covers this website. It follows Albanian Law No. 124/2024 on Personal Data Protection, which replaced Law No. 9887/2008. It also follows the EU General Data Protection Regulation (GDPR), which applies when we offer homes or stays to people who are in the European Union (Art. 3(2)).",
          "Our representative in the European Union, under GDPR Art. 27: {representative}",
        ],
      },
      {
        id: "collect",
        title: "What we collect",
        gist: "What you choose to tell us, and the little a website needs in order to open.",
        rows: [
          { term: "Contact form", text: "Your name, email address and what you are interested in. Without these the inquiry cannot be sent. Your surname, telephone number, country of residence and message are optional. The language you were reading and the time of sending are added." },
          { term: "Direct contact", text: "If you call, email or write to us on WhatsApp or Instagram: your number, address or profile name, and what you tell us." },
          { term: "Cookies", text: "One: {cookie}. It remembers the language you pick, and it is set only when you pick one. Your answer about cookies, with its date, is kept in your browser’s storage, as {consent}. Both are necessary, and you can delete them in your browser at any time." },
          { term: "Server records", text: "Like any website, ours receives your IP address, your browser type and the page you ask for. The IP address also shows which country you are in, so the site can open in your language. We do not store that country." },
          { term: "Analytics", text: "None today. No analytics, advertising or tracking tools run on this website. If any are added, this page will say so first, and each one loads only if you allow it in the cookie settings at the foot of every page." },
        ],
        text: [],
      },
      {
        id: "purpose",
        title: "Why we use it",
        gist: "For these purposes and no others.",
        rows: [
          { term: "To answer you", text: "To reply to your inquiry, send the dossier you ask for and arrange a viewing." },
          { term: "To speak your language", text: "To open the website, and to answer you, in the language you read." },
          { term: "To keep the site working", text: "To deliver its pages, turn away automated messages and protect it from misuse." },
        ],
        text: ["This website makes no automated decisions about you and builds no profile of you."],
      },
      {
        id: "basis",
        title: "Legal basis",
        gist: "Each use rests on a ground found in both laws.",
        rows: [
          { term: "Steps before a contract", text: "Answering your inquiry about a residence, sending its dossier and arranging a viewing.", law: "GDPR Art. 6(1)(b) · Law 124/2024 Art. 7(1)(b)" },
          { term: "Legitimate interest", text: "Answering general questions, keeping the website secure and showing it in your language.", law: "GDPR Art. 6(1)(f) · Law 124/2024 Art. 7(1)(dh)" },
          { term: "Consent", text: "Anything optional we may ask you for later, such as analytics. You can withdraw it at any time. What was done before then stays lawful.", law: "GDPR Art. 6(1)(a) · Law 124/2024 Art. 7(1)(a)" },
          { term: "Legal obligation", text: "The records the law requires us to keep if you buy a residence.", law: "GDPR Art. 6(1)(c) · Law 124/2024 Art. 7(1)(c)" },
        ],
        text: [],
      },
      {
        id: "retention",
        title: "How long we keep it",
        gist: "No longer than the purpose needs.",
        rows: [
          { term: "Inquiries", text: "Up to {months} months after our last exchange. Then they are deleted." },
          { term: "Purchases", text: "If you buy a residence, its contract records are kept for as long as civil, tax and accounting law requires." },
          { term: "Language and cookie answer", text: "The language for one year, the cookie answer until you delete it in your browser." },
          { term: "Server records", text: "For the limited time set by the company that hosts the website." },
        ],
        text: [],
      },
      {
        id: "processors",
        title: "Who else handles it",
        gist: "The companies that work for us see only what their task needs and act on our instructions.",
        rows: [
          { term: "Vercel Inc., United States", text: "Hosts the website and passes your inquiry on." },
          { term: "{provider}", text: "Receives inquiries from the contact form and delivers them to the residence team." },
          { term: "WhatsApp and Instagram", text: "Only if you choose to write to us there. Meta runs both and handles your messages under its own privacy policy, not on our instructions." },
        ],
        text: ["Some of these companies work outside Albania and the European Economic Area. Your details go there only under safeguards the law accepts, such as an adequacy decision or standard contractual clauses (GDPR Arts. 45 and 46, Law 124/2024 Arts. 40 and 41). Write to us for a copy of them."],
      },
      {
        id: "rights",
        title: "Your rights",
        gist: "Both laws give you these rights over your details. Using them is free.",
        rows: [
          { term: "Access", text: "Ask whether we hold details about you, and receive a copy of them.", law: "GDPR Art. 15 · Law 124/2024 Art. 14" },
          { term: "Correction", text: "Have wrong details corrected and missing ones added.", law: "GDPR Art. 16 · Law 124/2024 Art. 15(1)" },
          { term: "Deletion", text: "Have your details erased when we no longer need them, when you withdraw your consent, or when you object and no stronger reason to keep them remains.", law: "GDPR Art. 17 · Law 124/2024 Art. 15(2)" },
          { term: "Portability", text: "Receive the details you gave us, under a contract or with your consent, in a common file that machines can read, or have them sent to someone else.", law: "GDPR Art. 20 · Law 124/2024 Art. 18" },
          { term: "Restriction", text: "Have us pause the use of your details while a question about them is settled.", law: "GDPR Art. 18 · Law 124/2024 Art. 17" },
          { term: "Automated decisions", text: "Not be subject to a decision that a machine takes alone and that affects you seriously. This website takes none.", law: "GDPR Art. 22 · Law 124/2024 Art. 20" },
        ],
        text: ["We answer within 30 days. A complex request can take up to 60, and we will tell you why within the first 30. We may ask you to confirm who you are. You can complain to the Commissioner for the Right to Information and Personal Data Protection in Tirana ({authority}). In the European Union, you can complain to the data protection authority where you live, where you work or where you think the rules were broken. You can also go to court (GDPR Arts. 77 and 79, Law 124/2024 Arts. 86 and 88)."],
      },
      {
        id: "objection",
        title: "Your right to object",
        gist: "You can object at any time to any use that rests on legitimate interest, and to direct marketing.",
        text: [
          "Against legitimate interest, tell us what in your situation speaks against the use. We stop, unless we have a compelling reason that weighs more. Against direct marketing you need no reason, and we always stop.",
          "This right comes from GDPR Art. 21 and Law 124/2024 Art. 19.",
        ],
      },
      {
        id: "contact",
        title: "Write to us",
        gist: "For any question about your details, or to use one of your rights: {email}",
        text: ["When this policy changes, the new version appears here with its date."],
      },
    ],
  } as Legal,

  /** /cookie-policy. What is listed in its table comes from `lib/cookies.ts`. */
  cookiePolicy: {
    title: halves("Cookie ", "policy"),
    alt: "A walnut wardrobe behind clear glass doors, its shelves lit and in order",
    heading: halves("What we keep, ", "and why."),
    lead: "This site keeps as little as it can: the language you pick and your answer about cookies. It uses no analytics or marketing cookies today, and would need your permission first.",
    clauses: [
      {
        id: "meaning",
        title: "What a cookie is",
        gist: "A small note that your browser keeps for a website and shows it again on your next visit.",
        text: [
          "Some notes are cookies, others sit in the browser’s local storage. We treat both alike and list both below. Ours hold no name, no contact details and nothing from your inquiry.",
        ],
      },
      {
        id: "list",
        title: "What this site uses",
        gist: "Two entries are in use today, and both are strictly necessary.",
        text: [
          "Square brackets mark what is not known yet: no analytics or marketing service has been chosen. Its real names, provider and durations will stand here before it is switched on.",
        ],
      },
      {
        id: "rules",
        title: "The rules we follow",
        gist: "What a site needs in order to run may be kept without asking. Everything else waits for your yes.",
        text: [
          "So say Art. 5(3) of the EU ePrivacy Directive (2002/58/EC) and Art. 158 of Albanian Law No. 54/2024 on Electronic Communications.",
          "Your yes is consent under the GDPR (Arts. 6(1)(a) and 7) and Law No. 124/2024 (Arts. 7(1)(a) and 8). You can withdraw it at any time, as easily as you gave it.",
        ],
      },
      {
        id: "choice",
        title: "Change your choice",
        gist: "Say yes, say no, or change your mind whenever you like.",
        text: [
          "If you refuse, every page still works the same. You can open these settings again from the foot of every page.",
        ],
      },
      {
        id: "browser",
        title: "In your browser",
        gist: "Your browser can show, delete or block what websites keep.",
        text: [
          "If you delete ours, the site forgets the language you picked and asks about cookies again. Each browser explains the steps:",
        ],
      },
      {
        id: "elsewhere",
        title: "Links to other sites",
        gist: "WhatsApp and Instagram open outside this site, under their own cookie policies.",
        text: ["Nothing of theirs loads on our pages."],
      },
      {
        id: "changes",
        title: "When this page changes",
        gist: "If we add a category, or change what one is for, we ask for your choice again.",
        text: ["The date at the top of the page shows when it last changed."],
      },
    ],
    table: {
      caption: "What this site keeps in your browser, by category",
      name: "Name",
      purpose: "Purpose",
      provider: "Provider",
      duration: "Duration",
      necessary: "Strictly necessary",
      inUse: "In use, always on",
      notInUse: "Not in use yet, only with your permission",
      kinds: { cookie: "Cookie", local: "Local storage" },
      purposes: {
        language: "Remembers the language you pick.",
        consent: "Remembers your choice about cookies and when you made it.",
        analytics: "Counts visits and shows which pages are read.",
        marketing: "Measures our advertising and shows you The Ionis Grand on other sites.",
      },
      lasts: { year: "1 year", cleared: "Until you delete it", unknown: "[To be confirmed]" },
    },
    /** Read aloud for each browser’s link. */
    browserLink: "{browser}: how to see and delete cookies",
    choice: {
      none: "You have not chosen yet, so analytics and marketing are off.",
      on: "Allowed",
      off: "Not allowed",
    },
  },
};

export type Copy = typeof en;
export type Chapter = keyof Copy;
