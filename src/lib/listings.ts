export type ListingCategory = "villas" | "penthouses" | "estates";

export interface RoomHotspot {
  id: string;
  name: string;
  area: string;
  ceiling: string;
  notes: string;
  /** Position of the pin on the plan, as a percentage of the drawing. */
  top: string;
  left: string;
}

export interface FloorLevel {
  id: string;
  label: string;
  /** Interior partitions drawn inside the 460×320 envelope (SVG viewBox 600×450). */
  walls: [number, number, number, number][];
  rooms: RoomHotspot[];
}

export interface Listing {
  id: string;
  title: string;
  category: ListingCategory;
  location: string;
  area: string;
  price: string;
  image: string;
  imageAlt: string;
  floorPlan: {
    trueNorth: string;
    width: string;
    levels: FloorLevel[];
  };
}

export const LISTINGS: Listing[] = [
  {
    id: "01",
    title: "Villa Solhem",
    category: "villas",
    location: "Vaxholm, Stockholm",
    area: "540 m²",
    price: "€4,850,000",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Villa Solhem: low white villa with a pool and terrace at dusk",
    floorPlan: {
      trueNorth: "18° E",
      width: "22.40 m",
      levels: [
        {
          id: "ground",
          label: "Level 01",
          walls: [
            [70, 200, 360, 200],
            [360, 60, 360, 380],
            [360, 260, 530, 260],
          ],
          rooms: [
            {
              id: "living",
              name: "Great Hall & Sunken Salon",
              area: "96 m²",
              ceiling: "4.2 m",
              notes: "Honed Gotland limestone flooring with recessed perimeter solar glazing.",
              top: "42%",
              left: "32%",
            },
            {
              id: "kitchen",
              name: "Culinary Studio & Scullery",
              area: "48 m²",
              ceiling: "3.2 m",
              notes: "Smoked oak cabinetry and monolithic quartzite kitchen island.",
              top: "28%",
              left: "68%",
            },
            {
              id: "terrace",
              name: "Cantilevered Coastal Terrace",
              area: "115 m²",
              ceiling: "Open Air",
              notes: "Integrated bio-ethanol linear burner with frameless glass wind-guards.",
              top: "74%",
              left: "50%",
            },
          ],
        },
        {
          id: "upper",
          label: "Level 02",
          walls: [
            [300, 60, 300, 380],
            [300, 220, 530, 220],
          ],
          rooms: [
            {
              id: "primary",
              name: "Primary Bedroom Suite",
              area: "62 m²",
              ceiling: "3.4 m",
              notes: "East-facing equinox framing with private dressing gallery and ensuite.",
              top: "36%",
              left: "35%",
            },
            {
              id: "observatory",
              name: "Study & Stargazing Gallery",
              area: "34 m²",
              ceiling: "3.2 m",
              notes: "Acoustically damped timber slat ceilings and motorized solar skylights.",
              top: "48%",
              left: "66%",
            },
          ],
        },
      ],
    },
  },
  {
    id: "02",
    title: "The Glass Pavilion",
    category: "estates",
    location: "Djurgården, Stockholm",
    area: "820 m²",
    price: "€8,200,000",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "The Glass Pavilion: glazed modern estate with a long pool",
    floorPlan: {
      trueNorth: "6° W",
      width: "34.80 m",
      levels: [
        {
          id: "ground",
          label: "Level 01",
          walls: [
            [220, 60, 220, 380],
            [380, 60, 380, 380],
            [380, 220, 530, 220],
          ],
          rooms: [
            {
              id: "gallery",
              name: "Art Gallery Hall",
              area: "140 m²",
              ceiling: "5.6 m",
              notes: "Museum-grade north light with UV-filtered clerestory glazing.",
              top: "50%",
              left: "24%",
            },
            {
              id: "dining",
              name: "Glazed Dining Pavilion",
              area: "88 m²",
              ceiling: "4.0 m",
              notes: "Fully retractable glass walls opening onto the reflecting pool.",
              top: "50%",
              left: "50%",
            },
            {
              id: "pool",
              name: "Indoor Lap Pool",
              area: "72 m²",
              ceiling: "4.8 m",
              notes: "25-metre lane lined in dark basalt with a heated stone deck.",
              top: "70%",
              left: "76%",
            },
          ],
        },
        {
          id: "upper",
          label: "Level 02",
          walls: [
            [280, 60, 280, 380],
            [280, 200, 530, 200],
          ],
          rooms: [
            {
              id: "primary",
              name: "Primary Wing",
              area: "110 m²",
              ceiling: "3.6 m",
              notes: "Two dressing rooms and a private terrace overlooking the canal.",
              top: "48%",
              left: "30%",
            },
            {
              id: "guest",
              name: "Guest Suites",
              area: "96 m²",
              ceiling: "3.2 m",
              notes: "Three ensuite bedrooms arranged around a planted lightwell.",
              top: "34%",
              left: "68%",
            },
            {
              id: "library",
              name: "Library",
              area: "42 m²",
              ceiling: "3.2 m",
              notes: "Floor-to-ceiling oak shelving with a rolling ladder.",
              top: "72%",
              left: "68%",
            },
          ],
        },
      ],
    },
  },
  {
    id: "03",
    title: "Strandvägen Penthouse",
    category: "penthouses",
    location: "Östermalm, Stockholm",
    area: "340 m²",
    price: "€6,100,000",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Strandvägen Penthouse: bright open-plan living room with large windows",
    floorPlan: {
      trueNorth: "12° E",
      width: "26.10 m",
      levels: [
        {
          id: "main",
          label: "Penthouse",
          walls: [
            [70, 220, 300, 220],
            [300, 60, 300, 380],
            [300, 180, 530, 180],
            [420, 180, 420, 380],
          ],
          rooms: [
            {
              id: "salon",
              name: "Waterfront Salon",
              area: "84 m²",
              ceiling: "3.8 m",
              notes: "Restored 1890s cornicing above herringbone oak and a marble fireplace.",
              top: "34%",
              left: "28%",
            },
            {
              id: "kitchen",
              name: "Chef's Kitchen",
              area: "38 m²",
              ceiling: "3.2 m",
              notes: "Brushed steel island and a walk-in pantry.",
              top: "28%",
              left: "70%",
            },
            {
              id: "primary",
              name: "Primary Bedroom",
              area: "46 m²",
              ceiling: "3.2 m",
              notes: "Bay views over Nybroviken with a limestone ensuite.",
              top: "68%",
              left: "60%",
            },
            {
              id: "roof",
              name: "Roof Terrace",
              area: "70 m²",
              ceiling: "Open Air",
              notes: "Wraparound terrace with an outdoor kitchen and planted borders.",
              top: "72%",
              left: "24%",
            },
          ],
        },
      ],
    },
  },
  {
    id: "04",
    title: "Archipelago Retreat",
    category: "villas",
    location: "Sandhamn Island",
    area: "460 m²",
    price: "€3,900,000",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Archipelago Retreat: open-plan living space with timber and glass",
    floorPlan: {
      trueNorth: "24° E",
      width: "19.60 m",
      levels: [
        {
          id: "ground",
          label: "Level 01",
          walls: [
            [70, 240, 530, 240],
            [320, 60, 320, 240],
          ],
          rooms: [
            {
              id: "living",
              name: "Living & Hearth Room",
              area: "72 m²",
              ceiling: "4.6 m",
              notes: "Vaulted pine ceiling around a central soapstone hearth.",
              top: "34%",
              left: "32%",
            },
            {
              id: "kitchen",
              name: "Kitchen & Dining",
              area: "44 m²",
              ceiling: "3.2 m",
              notes: "Larch cabinetry with a long table facing the sea.",
              top: "34%",
              left: "72%",
            },
            {
              id: "sauna",
              name: "Sauna & Jetty Deck",
              area: "38 m²",
              ceiling: "2.6 m",
              notes: "Wood-fired sauna steps from a private swimming jetty.",
              top: "74%",
              left: "50%",
            },
          ],
        },
        {
          id: "upper",
          label: "Level 02",
          walls: [
            [240, 60, 240, 380],
            [240, 220, 530, 220],
          ],
          rooms: [
            {
              id: "primary",
              name: "Primary Loft",
              area: "48 m²",
              ceiling: "3.8 m",
              notes: "Gable window framing the outer archipelago.",
              top: "50%",
              left: "26%",
            },
            {
              id: "bunk",
              name: "Guest & Bunk Rooms",
              area: "52 m²",
              ceiling: "3.0 m",
              notes: "Two guest rooms and a built-in bunk room for six.",
              top: "40%",
              left: "66%",
            },
          ],
        },
      ],
    },
  },
];

export const RESIDENCE_OPTIONS = [
  ...LISTINGS.map((listing) => listing.title),
  "General Consultation",
] as const;
