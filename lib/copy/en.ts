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
    place: "Vlora Waterfront · Ionian Sea",
    language: "Language",
  },

  hero: {
    alt: "The white terraces of The Ionis Grand above its pool deck, with Vlora Marina and the Ionian Sea beyond",
    line: halves("Sculpted by ", "Light & Sea"),
  },

  story: {
    title: halves("Every floor ", "is a horizon"),
    alt: "A family walking hand in hand along the promenade toward the three towers of The Ionis Grand",
    lead: "However high you stand, the sea meets the sky exactly at eye level. {floors} floors of white terraces are drawn around that line.",
    floors: "Twenty-nine",
    ground:
      "At the ground it begins with a water garden, a brass plate, and a lobby in walnut and grey marble. Above it come the suites of a five-star hotel, then the private residences, and the sky penthouses on the top two levels.",
    height:
      "The higher the floor, the further the line moves out. From level {level} the horizon is {near} km away, and from the penthouses {far} km. Closer in, Vlora Marina lies on one side of the building and the Old Beach Park on the other.",
  },

  strip: [
    "29 Stories",
    "Architecture by XDGA",
    "Vlora Marina",
    "Five-Star Hotel",
    "Private Waterfront",
    "Old Beach Park",
    "Branded Residences",
  ],

  teaser: {
    eyebrow: "Residences for sale",
    title: halves("Choose a floor, ", "then the view."),
    lead: "Created for every person, and for everything you could ask of a home. No limits of space, no limits of view. What you were looking for is here.",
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
      title: halves("Everything, ", "under one roof."),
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
    spa: { name: "Spa", place: "Level −4", note: "An indoor pool and steam rooms, lined in walnut and marble.", alt: "The walnut-panelled spa with its indoor pool and steam rooms" },
    gym: { name: "Fitness", place: "Sea view", note: "A training room behind a glass wall over the marina.", alt: "Treadmills facing a glass wall over the water" },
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
    copy: "Every question you may have, we already have the answer. Go and find yours.",
    more: "Read the answers",
  },

  residences: {
    eyebrow: "Residences for sale",
    title: halves("29 stories. ", "Pick yours."),
    alt: "The white facade of The Ionis Grand by day, floor above floor of furnished rooms behind full-height windows and linen curtains",
    homes: halves("Your home is waiting, ", "above the sea."),
    note: "Areas are illustrative. We left out the terrace, and the sea.",
    oneBedroom: "One bedroom, and a study of your own",
    threeBedrooms: "Three bedrooms, on the corner of the horizon",
    fourBedrooms: "Four-bedroom penthouse, next door to the sky",
    levels: "Levels {from}–{to}",
    roof: halves("The roof lounge ", "high above the bay"),
    roofAlt: "A sunny roof terrace with sofas and marble tables, the sea, the Vlora shore and the mountains beyond",
  },

  inclusions: {
    title: halves("What comes ", "with every residence."),
    foot: "The dossier of each residence lists its finishes, areas and parking in full.",
    items: {
      view: "The sea is first into the living room, along with the morning.",
      terrace: "A generous terrace, where summer dinners forget to end.",
      standard: "Quality you can feel by hand: pale stone, walnut, and work finished to a high standard, down to the last detail.",
      plan: "Rooms where life flows freely, and sleep keeps its quiet.",
      parking: "Your car rests in the shade, on three covered levels beneath the tower.",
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
    noHomes: "None, public level",
    available: { none: "None available", one: "{count} available", many: "{count} available" } satisfies Counted,
    availableOf: { none: "None of {total} available", one: "{count} of {total} available", many: "{count} of {total} available" } satisfies Counted,
    status: { available: "Available", reserved: "Reserved", sold: "Sold" },
    zonesLabel: "Zones",
    zones: {
      podium: { pill: "Podium", about: "Lobby and public rooms", name: "Grand Lobby & Podium", short: "Grand Lobby & Podium" },
      hotel: { pill: "Hotel", about: "Five-star corner and terrace suites", name: "The Ionis Hotel Suites", short: "Hotel Suites" },
      residences: { pill: "Residences", about: "One and three bedrooms", name: "Private Branded Residences", short: "Sky Residences" },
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
    back: "Elevation",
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
    openView: "{spread}° of open view over the marina and the Ionian Sea",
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
      far: "A black saloon on the polished floor of the covered parking, lit by a long line of light",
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
      spa: { name: "Spa", place: "Level −4", about: "Steam, massages and complete silence" },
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
    formLead: "Describe the morning you dream of: how high, with what view, with whom beside you. We will find the home. Only the message is optional, we need the rest.",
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

  /** Typed into the visitor's WhatsApp, ready to send. */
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
    send: "Send enquiry",
    sending: "Sending…",
    dossier: "I would like the dossier for Residence {code}.",
    thanks: "Thank you.",
    sent: "Your enquiry has reached the residence team. They will reply to {email}.",
    searchCountry: "Search country",
    searchPrefix: "Search country or code",
    noCountry: "No country found.",
    interests: {
      Residence: "Residence",
      "Hotel suite": "Hotel suite",
      Investment: "Investment",
      "Something else": "Something else",
    },
    problems: {
      name: "Tell us your name, so the team knows who to ask for.",
      surname: "Tell us your surname too.",
      email: "Enter an email address, like name@example.com.",
      prefix: "Choose the prefix of your phone number.",
      phone: "Enter your phone number, digits only after the prefix.",
      country: "Choose the country you live in.",
      interest: "Choose what you are interested in.",
      closed: "Enquiries are not open on this site yet, so nothing was sent.",
      failed: "The enquiry did not go through. Check your connection and send it again.",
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
          { q: "How far can I see from my floor?", a: "The horizon moves with you. From level {level}, at {altitude}, the sea line is {near} away. From the penthouses at level {top}, it is {far}." },
          { q: "What do residents share?", a: "An infinity pool terrace with cabanas over the sea, a roof lounge, a restaurant above the marina, a fitness room facing the water and a spa with an indoor pool on level −4." },
          { q: "Is there parking?", a: "Yes. Three levels below ground, −1 to −3, reached directly from the lifts." },
        ],
      },
      {
        id: "residences",
        label: "Residences",
        entries: [
          { q: "Which residences are there?", a: "Hotel suites on the lower levels, one-bedroom residences with a study and three-bedroom corner residences above them, and four-bedroom sky penthouses on the top two levels." },
          { q: "How is a hotel suite different from a residence?", a: "Hotel suites sit on levels 3 to 8 and belong to The Ionis Hotel, a five-star hotel. The residences, from level 9 upward, are private homes, with the penthouses at the top." },
          { q: "Are the residences finished when handed over?", a: "The interiors on this site are the studio's renders of the intended finish. The specification and what is included are listed in each residence's dossier." },
          { q: "Can I see a residence in person?", a: "Yes, by appointment. Ask for a private viewing and the residence team will set a time at the sales gallery on the Vlora waterfront." },
          { q: "Are the plans and availability final?", a: "No. The plans and availability marks in the deck are illustrative, so you can see how the building is arranged. The dossier carries the final layouts and areas, and the residence team confirms what is open when you write." },
        ],
      },
      {
        id: "buying",
        label: "Buying",
        entries: [
          { q: "Where are prices and payment plans?", a: "They are not published. They are sent privately, with the dossier for the residence you ask about." },
          { q: "Can I buy from abroad?", a: "Yes. Buyers from abroad are welcome, and the residence team explains each step and the documents needed, in writing, by phone or on WhatsApp, as you prefer." },
          { q: "When is the building complete?", a: "The timeline is sent with the dossier, and the residence team keeps you informed at each stage." },
          { q: "How do I reserve a residence?", a: "Write to the residence team with the residence you want. They confirm whether it is open and explain how a reservation is made." },
          { q: "How do I ask for a dossier?", a: "Choose a residence in the deck and request its dossier, or write to the residence team from the contact page. Nothing is confirmed on screen until your message has actually reached the team." },
        ],
      },
    ] as Topic[],
  },
};

export type Copy = typeof en;
export type Chapter = keyof Copy;
