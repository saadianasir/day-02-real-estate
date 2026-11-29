export type Property = {
  id: string;
  name: string;
  location: string;
  city: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  area: number;
  type: "Villa" | "Residence" | "Penthouse" | "Estate";
  image: string;
  gallery: string[];
  tag: string;
  description: string;
};

const image = (id: string, width = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export const properties: Property[] = [
  {
    id: "casa-serena",
    name: "Casa Serena",
    location: "Palm Beach, Florida",
    city: "Palm Beach",
    price: 4850000,
    bedrooms: 5,
    bathrooms: 6,
    area: 4820,
    type: "Villa",
    image: image("photo-1600607687939-ce8a6c25118c"),
    gallery: [
      image("photo-1600607687939-ce8a6c25118c"),
      image("photo-1600566753086-00f18fb6b3ea"),
      image("photo-1600607687644-c7171b42498f"),
      image("photo-1600607687920-4e2a09cf159d"),
    ],
    tag: "Just listed",
    description:
      "A quiet expression of coastal living, Casa Serena pairs generous, light-filled rooms with the easy elegance of its tropical setting. A walled garden, sun-warmed pool and considered natural materials make every day feel like a retreat.",
  },
  {
    id: "the-willow-house",
    name: "The Willow House",
    location: "East Hampton, New York",
    city: "East Hampton",
    price: 6750000,
    bedrooms: 6,
    bathrooms: 7,
    area: 6150,
    type: "Estate",
    image: image("photo-1600566753190-17f0baa2a6c3"),
    gallery: [
      image("photo-1600566753190-17f0baa2a6c3"),
      image("photo-1600607687939-ce8a6c25118c"),
      image("photo-1600566753086-00f18fb6b3ea"),
      image("photo-1600607687644-c7171b42498f"),
    ],
    tag: "Private collection",
    description:
      "Set behind a graceful tree-lined approach, The Willow House is a modern country retreat with beautifully proportioned entertaining spaces, six private suites and grounds designed for long summer afternoons.",
  },
  {
    id: "villa-oliva",
    name: "Villa Oliva",
    location: "Montecito, California",
    city: "Montecito",
    price: 8950000,
    bedrooms: 5,
    bathrooms: 5,
    area: 5340,
    type: "Villa",
    image: image("photo-1600607687920-4e2a09cf159d"),
    gallery: [
      image("photo-1600607687920-4e2a09cf159d"),
      image("photo-1600607687644-c7171b42498f"),
      image("photo-1600566753086-00f18fb6b3ea"),
      image("photo-1600566753190-17f0baa2a6c3"),
    ],
    tag: "Exceptional",
    description:
      "A private Mediterranean-inspired sanctuary nestled in the foothills. Villa Oliva brings together sculptural architecture, mature olive trees and seamless indoor-outdoor living with sweeping mountain views.",
  },
  {
    id: "park-avenue-residence",
    name: "Park Avenue Residence",
    location: "Upper East Side, New York",
    city: "New York",
    price: 3250000,
    bedrooms: 3,
    bathrooms: 3,
    area: 2980,
    type: "Residence",
    image: image("photo-1600607687644-c7171b42498f"),
    gallery: [
      image("photo-1600607687644-c7171b42498f"),
      image("photo-1600607687920-4e2a09cf159d"),
      image("photo-1600607687939-ce8a6c25118c"),
      image("photo-1600566753086-00f18fb6b3ea"),
    ],
    tag: "New to market",
    description:
      "A gracious pre-war home reimagined with a light touch. High ceilings, herringbone oak floors and elegant proportions create an inviting canvas just moments from Central Park.",
  },
  {
    id: "laurel-canyon",
    name: "Laurel Canyon House",
    location: "Los Angeles, California",
    city: "Los Angeles",
    price: 4100000,
    bedrooms: 4,
    bathrooms: 4,
    area: 3760,
    type: "Residence",
    image: image("photo-1600566753086-00f18fb6b3ea"),
    gallery: [
      image("photo-1600566753086-00f18fb6b3ea"),
      image("photo-1600566753190-17f0baa2a6c3"),
      image("photo-1600607687920-4e2a09cf159d"),
      image("photo-1600607687644-c7171b42498f"),
    ],
    tag: "Open Sunday",
    description:
      "Thoughtfully set into its hillside surroundings, this serene modern home opens to a succession of intimate terraces and leafy views. A calm palette and warm timber details bring a sense of ease to every room.",
  },
  {
    id: "the-garden-penthouse",
    name: "The Garden Penthouse",
    location: "West Village, New York",
    city: "New York",
    price: 5600000,
    bedrooms: 3,
    bathrooms: 4,
    area: 3420,
    type: "Penthouse",
    image: image("photo-1600566753190-17f0baa2a6c3"),
    gallery: [
      image("photo-1600566753190-17f0baa2a6c3"),
      image("photo-1600607687939-ce8a6c25118c"),
      image("photo-1600607687644-c7171b42498f"),
      image("photo-1600566753086-00f18fb6b3ea"),
    ],
    tag: "Terrace living",
    description:
      "An uncommon village residence with a beautifully planted private terrace. The penthouse's open living spaces, bespoke kitchen and carefully selected finishes offer a quietly distinctive city home.",
  },
  {
    id: "cypress-cove",
    name: "Cypress Cove",
    location: "Coral Gables, Florida",
    city: "Coral Gables",
    price: 2890000,
    bedrooms: 4,
    bathrooms: 4,
    area: 3610,
    type: "Villa",
    image: image("photo-1600607687939-ce8a6c25118c"),
    gallery: [
      image("photo-1600607687939-ce8a6c25118c"),
      image("photo-1600566753086-00f18fb6b3ea"),
      image("photo-1600607687920-4e2a09cf159d"),
      image("photo-1600566753190-17f0baa2a6c3"),
    ],
    tag: "Garden estate",
    description:
      "A sunlit residence with a distinctly relaxed character. Broad verandas, established tropical planting and a private pool make Cypress Cove an effortless place to gather and unwind.",
  },
  {
    id: "cedar-ridge",
    name: "Cedar Ridge",
    location: "Aspen, Colorado",
    city: "Aspen",
    price: 7400000,
    bedrooms: 5,
    bathrooms: 6,
    area: 5190,
    type: "Estate",
    image: image("photo-1600607687920-4e2a09cf159d"),
    gallery: [
      image("photo-1600607687920-4e2a09cf159d"),
      image("photo-1600566753190-17f0baa2a6c3"),
      image("photo-1600566753086-00f18fb6b3ea"),
      image("photo-1600607687644-c7171b42498f"),
    ],
    tag: "Mountain retreat",
    description:
      "A warm contemporary retreat where natural stone and cedar sit comfortably against the mountain landscape. Intimate gathering spaces, a generous hearth and long views make this home special in every season.",
  },
];

export const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
