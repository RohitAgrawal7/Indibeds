import type {
  CategoryId,
  Colorway,
  FabricId,
  PatternId,
  Product,
  ShopView,
  SizeId,
} from "@/lib/types";

export const fabricOrder: FabricId[] = [
  "cotton",
  "satin",
  "linen",
  "microfiber",
  "flannel",
  "kids",
];

export const fabricMeta: Record<
  FabricId,
  { label: string; line: string; guide: string; care: string }
> = {
  cotton: {
    label: "Cotton",
    line: "Dry, calm, and easy to live on.",
    guide:
      "Cotton is the house staple. It breathes, takes colour cleanly, and suits most of the Indian year. It will crease a little. That is the cloth, not a fault.",
    care: "Machine wash cold with a mild detergent. Line dry in the shade. Iron while the sheet is still slightly damp, on a warm setting.",
  },
  satin: {
    label: "Satin",
    line: "Smooth, cool, and a little luminous.",
    guide:
      "Satin is the cloth for a bed that should look dressed in daylight and feel sleek at night. It drapes, it shines softly, and it is a natural choice for gifting and weddings.",
    care: "Wash cold on a gentle cycle. Skip bleach. Hang to dry and iron on low, on the reverse, if you want the surface smooth.",
  },
  linen: {
    label: "Linen",
    line: "Textured, airy, and better with age.",
    guide:
      "Linen sleeps cool and looks relaxed. The creases are part of the cloth. It softens each time it is washed, which is why people who love it rarely go back.",
    care: "Wash cool. Expect creases. Iron damp for a pressed look, or leave the texture alone. It softens with use.",
  },
  microfiber: {
    label: "Microfiber",
    line: "Soft, light, and simple to keep.",
    guide:
      "Microfiber is the practical cloth: quick to dry, kind to a smaller budget, and easy for a bed that is changed often. It can sleep a little warmer than cotton.",
    care: "Wash cold. Skip fabric softener if you want the cloth to stay fresh. Tumble on low or hang. It dries quickly.",
  },
  flannel: {
    label: "Flannel",
    line: "Brushed, quiet, and made for cold nights.",
    guide:
      "Flannel is the winter cloth. The surface is brushed so it feels warm on first touch. It is the right layer when the weather turns, and too much once summer returns.",
    care: "Wash cold. A little shedding at first is normal. Dry on low. It feels softer after the first wash.",
  },
  kids: {
    label: "Kids",
    line: "Clear colours and prints for a smaller bed.",
    guide:
      "The kids cloth is printed and easy to place in a child’s room: stars, checks, and soft grounds. Wash it before the first night, and choose a mild detergent.",
    care: "Wash before first use. Close any fasteners. Use a mild detergent and an extra rinse. Line dry.",
  },
};

export const sizeMeta: Record<SizeId, { label: string; detail: string }> = {
  single: { label: "Single", detail: "Sheet about 60 × 90 in" },
  double: { label: "Double", detail: "Sheet about 90 × 100 in" },
  king: { label: "King", detail: "Sheet about 108 × 108 in" },
  standard: { label: "Standard", detail: "House size" },
};

export const categoryMeta: Record<
  CategoryId,
  { label: string; href: string; noun: string }
> = {
  "solid-bedsheets": {
    label: "Solid Bedsheets",
    href: "/solid-bedsheets",
    noun: "solid bedsheet",
  },
  "ethnic-bedsheets": {
    label: "Ethnic Bedsheets",
    href: "/ethnic-bedsheets",
    noun: "ethnic bedsheet",
  },
  "trendy-prints": {
    label: "Trendy Prints",
    href: "/trendy-prints",
    noun: "print set",
  },
  "single-dohars": {
    label: "Single Bed Dohars",
    href: "/single-dohars",
    noun: "single dohar",
  },
  "double-dohars": {
    label: "Double Bed Dohars",
    href: "/double-dohars",
    noun: "double dohar",
  },
  bedspreads: { label: "Bedspreads", href: "/bedspreads", noun: "bedspread" },
  "pillows-cushions": {
    label: "Pillows & Cushions",
    href: "/pillows-cushions",
    noun: "pillow & cushion",
  },
  "cushion-covers": {
    label: "Cushion covers",
    href: "/cushion-covers",
    noun: "cushion cover",
  },
  comforters: { label: "Comforters", href: "/comforters", noun: "comforter" },
};

const sw = (
  id: string,
  name: string,
  hex: string,
  pattern: PatternId,
): Colorway => ({ id, name, hex, pattern });

const bed = ["single", "double", "king"] as SizeId[];

export const products: Product[] = [
  {
    id: "cotton-percale",
    name: "Everyday Cotton Percale",
    category: "solid-bedsheets",
    fabric: "cotton",
    tag: "Bestseller",
    price: 1499,
    sizes: bed,
    summary: "A cool, matte cotton for the bed you actually sleep in.",
    description:
      "Percale is cotton woven so the surface stays dry and matte, not slippery. This is the sheet we would put on a bed that is used every night: calm colours, a clear weave, and a set you can wash without fuss. The single size sits at the door of The 1500 Store.",
    includes: "1 flat bedsheet and 2 pillow covers",
    features: [
      "Matte cotton weave that sleeps cooler than satin",
      "Flat sheet with two matching pillow covers",
      "Colour is the same cloth study on the sheet and the pillows",
      "Single, double, and king, priced for the size you choose",
    ],
    colors: [
      sw("ivory", "Ivory", "#e7dcc8", "weave"),
      sw("sand", "Sand", "#d7b58a", "weave"),
      sw("sage", "Sage", "#b7c3ae", "weave"),
      sw("indigo", "Indigo", "#31456b", "weave"),
      sw("white", "White", "#f3f0e8", "weave"),
    ],
  },
  {
    id: "hotel-satin",
    name: "Hotel Satin Sheen",
    category: "solid-bedsheets",
    fabric: "satin",
    price: 1899,
    sizes: bed,
    summary: "A smooth satin with a soft hotel shine.",
    description:
      "This satin is cut for people who want the bed to look finished the moment it is made. The surface catches light in a band, the way a hotel bed does at the foot. It feels cool when you get in and drapes cleanly over the side.",
    includes: "1 flat bedsheet and 2 pillow covers",
    features: [
      "Smooth satin with a soft sheen, not a harsh shine",
      "Works well as a gift because the cloth looks dressed on its own",
      "Pillow covers cut from the same colourway",
      "Gentle wash keeps the surface even",
    ],
    colors: [
      sw("champagne", "Champagne", "#e4cfaa", "sheen"),
      sw("blush", "Blush", "#e3b7be", "sheen"),
      sw("pewter", "Pewter", "#c5ced6", "sheen"),
      sw("midnight", "Midnight", "#1e2a44", "sheen"),
    ],
  },
  {
    id: "washed-linen",
    name: "Washed Linen Sheet",
    category: "solid-bedsheets",
    fabric: "linen",
    price: 2299,
    sizes: bed,
    summary: "Airy linen with the crease left in.",
    description:
      "Washed linen is already softened, so the first night is not stiff. The cloth breathes in warm weather and looks honest in daylight: texture, a little slub, and colours that sit quietly in a room. If you want a perfectly pressed hotel bed, choose satin. If you want a bed that looks lived in, choose this.",
    includes: "1 flat bedsheet and 2 pillow covers",
    features: [
      "Washed linen that starts softer than raw linen",
      "Sleeps cool and gets better with washing",
      "Crease is part of the finish",
      "Four grounded colours: oat, stone, olive, clay",
    ],
    colors: [
      sw("oat", "Oat", "#d2c2a6", "linen"),
      sw("stone", "Stone", "#c4b8a4", "linen"),
      sw("olive", "Olive", "#8ea084", "linen"),
      sw("clay", "Clay", "#c48a72", "linen"),
    ],
  },
  {
    id: "easy-micro",
    name: "Easy Microfiber Set",
    category: "solid-bedsheets",
    fabric: "microfiber",
    price: 999,
    sizes: bed,
    summary: "A light, easy set for a bed that is changed often.",
    description:
      "Microfiber is the set we keep for guest rooms, hostel cupboards, and anyone who wants a soft sheet without a long care ritual. It dries quickly, the colours stay even, and the single size is the most approachable price in the sheet library.",
    includes: "1 flat bedsheet and 2 pillow covers",
    features: [
      "Light microfiber that dries faster than cotton",
      "A practical guest-room and everyday set",
      "Smooth hand, with very little texture",
      "The single size starts under one thousand rupees",
    ],
    colors: [
      sw("cloud", "Cloud", "#e4e8ee", "smooth"),
      sw("grey", "Grey", "#c5c8ce", "smooth"),
      sw("navy", "Navy", "#2c3e55", "smooth"),
      sw("petal", "Petal", "#f0d5d8", "smooth"),
    ],
  },
  {
    id: "winter-flannel",
    name: "Winter Flannel Sheet",
    category: "solid-bedsheets",
    fabric: "flannel",
    tag: "Winter warm",
    price: 1799,
    sizes: bed,
    summary: "Brushed flannel for the months when cotton feels thin.",
    description:
      "The brush on this flannel is what you feel first: a soft nap that takes the edge off a cold room. Use it when the nights drop, then fold it away for summer. Berry and forest are the deeper winter colours; cream is the quieter one.",
    includes: "1 flat bedsheet and 2 pillow covers",
    features: [
      "Brushed surface that feels warm on contact",
      "Meant for cooler nights, not peak summer",
      "Softer after the first wash",
      "Matching pillow covers in the same nap and colour",
    ],
    colors: [
      sw("berry", "Berry", "#7c3a4a", "flannel"),
      sw("forest", "Forest", "#3e5c4a", "flannel"),
      sw("cream", "Cream", "#efe4d4", "flannel"),
      sw("charcoal", "Charcoal", "#3a3a3c", "flannel"),
    ],
  },
  {
    id: "little-star",
    name: "Little Star Sheet",
    category: "trendy-prints",
    fabric: "kids",
    price: 1299,
    sizes: bed,
    summary: "A star-printed sheet for a child’s bed.",
    description:
      "A simple star print on a light ground, sized the same way as the adult sheets so a single, double, or king bed in a child’s room is covered properly. Wash it once before the first night. The print is part of the cloth study, so you can see the colour before a studio photograph exists.",
    includes: "1 flat bedsheet and 2 pillow covers",
    features: [
      "Star print on a light ground",
      "Same size names as the rest of the sheet library",
      "Wash before the first use",
      "Also listed in the Kids room",
    ],
    colors: [
      sw("sky", "Sky", "#8eb7e0", "stars"),
      sw("lemon", "Lemon", "#f3e2a2", "stars"),
      sw("lilac", "Lilac", "#d7c6e6", "stars"),
      sw("mint", "Mint", "#b7dfd0", "stars"),
    ],
  },
  {
    id: "verandah-stripe",
    name: "Verandah Stripe Cotton",
    category: "trendy-prints",
    fabric: "cotton",
    price: 1599,
    sizes: bed,
    summary: "Cotton with a clear stripe, like a shaded verandah.",
    description:
      "A stripe gives a bed structure without a busy print. This cotton is for rooms that already have wood, a plant, or a plain wall, and need the bed to do a little of the decorating. The stripe runs along the sheet and continues on the pillow covers.",
    includes: "1 flat bedsheet and 2 pillow covers",
    features: [
      "Cotton ground with a woven-looking stripe",
      "Calmer than a floral, clearer than a solid",
      "Pillow covers follow the same stripe",
      "Sits well with the Block Garden cover or a plain dohar",
    ],
    colors: [
      sw("blue-stripe", "Blue stripe", "#d5e2ee", "stripe"),
      sw("green-stripe", "Green stripe", "#d7e6d4", "stripe"),
      sw("rust-stripe", "Rust stripe", "#f0d4c6", "stripe"),
      sw("ink-stripe", "Ink stripe", "#d5d8e6", "stripe"),
    ],
  },
  {
    id: "evening-floral",
    name: "Evening Floral Satin",
    category: "ethnic-bedsheets",
    fabric: "satin",
    price: 2099,
    sizes: bed,
    summary: "Satin with a small floral, for a bed that can take pattern.",
    description:
      "The floral is small enough to read as texture from the door and clear enough to enjoy up close. On satin, the print sits on a smooth ground, so the bed looks occasion-ready without becoming a wedding set. Wine is the deepest of the four.",
    includes: "1 flat bedsheet and 2 pillow covers",
    features: [
      "Small floral on a satin ground",
      "A step more dressed than the plain Hotel Satin",
      "Four colours from rose to wine",
      "Same size steps as the rest of the sheets",
    ],
    colors: [
      sw("rose", "Rose", "#e7c3c8", "floral"),
      sw("wine", "Wine", "#6e3040", "floral"),
      sw("ivory-floral", "Ivory", "#f3eadc", "floral"),
      sw("sage-floral", "Sage", "#d5e0d2", "floral"),
    ],
  },
  {
    id: "block-cover",
    name: "Block Garden Cover",
    category: "bedspreads",
    fabric: "cotton",
    tag: "Bestseller",
    price: 1699,
    sizes: bed,
    summary: "A cotton bedcover with a block-printed garden.",
    description:
      "A bedcover is what you leave on during the day, so this one is designed to be seen. The floral reads like a block print: flowers spaced out on a cotton ground, not a photograph of a bouquet. Fold the sheet back at night, or sleep under the cover when you want a light layer.",
    includes: "1 bedcover",
    features: [
      "Cotton bedcover, meant to stay on the bed by day",
      "Floral spaced like a block print",
      "Light enough for an AC room with a sheet underneath",
      "Does not include pillow covers — add a pair if you want the bed finished",
    ],
    colors: [
      sw("garden", "Garden", "#f0d9c8", "floral"),
      sw("indigo-garden", "Indigo", "#243656", "floral"),
      sw("marigold", "Marigold", "#f0d7a4", "floral"),
      sw("leaf", "Leaf", "#d5e2cc", "floral"),
    ],
  },
  {
    id: "quilt-satin-cover",
    name: "Quilted Satin Cover",
    category: "bedspreads",
    fabric: "satin",
    price: 2199,
    sizes: bed,
    summary: "Satin with a quilted channel, for a smoother day-bed.",
    description:
      "Quilting gives satin a little more body, so the cover stays where you put it instead of sliding into a shine. Use it over the Hotel Satin sheet when you want the bed to look made, or on its own in a room that is already warm.",
    includes: "1 quilted bedcover",
    features: [
      "Satin face with a quilted channel",
      "More body than a plain satin sheet",
      "A day layer, not a winter-weight comforter",
      "Sheen stays soft because the quilting breaks the light",
    ],
    colors: [
      sw("pearl", "Pearl", "#f0e6d8", "sheen"),
      sw("taupe", "Taupe", "#cbb8a4", "sheen"),
      sw("slate", "Slate", "#8e98a3", "sheen"),
      sw("black-satin", "Black", "#1c1c1e", "sheen"),
    ],
  },
  {
    id: "linen-coverlet",
    name: "Linen Coverlet",
    category: "bedspreads",
    fabric: "linen",
    price: 2499,
    sizes: bed,
    summary: "A washed linen coverlet with almost no decoration.",
    description:
      "This is the cover for a bed that should look quiet. Washed linen, a plain face, and a weight you can use across a long season. It pairs with the Washed Linen Sheet when you want the whole bed in one cloth, or with white cotton when you want contrast.",
    includes: "1 linen coverlet",
    features: [
      "Washed linen, plain face",
      "A day cover and a light night layer",
      "Texture does the decorating",
      "The heaviest-looking calm piece in the cover library",
    ],
    colors: [
      sw("flax", "Flax", "#e4d5bf", "linen"),
      sw("mist", "Mist", "#d5d0c6", "linen"),
      sw("moss", "Moss", "#7f8f78", "linen"),
      sw("sand-linen", "Sand", "#c8ae8e", "linen"),
    ],
  },
  {
    id: "micro-cover",
    name: "Reversible Micro Cover",
    category: "bedspreads",
    fabric: "microfiber",
    price: 1399,
    sizes: bed,
    summary: "A light microfiber cover with two easy colours in the set.",
    description:
      "One cover, a smooth face, and a price that stays inside The 1500 Store on the single size. It is the cover we suggest when the bed needs to look finished and the household would rather not iron. Pick the colour you want facing up.",
    includes: "1 microfiber bedcover",
    features: [
      "Smooth microfiber, light in the hand",
      "Single size starts at ₹1,399",
      "Easy to pull up and leave for the day",
      "A simple partner for the Easy Microfiber sheet",
    ],
    colors: [
      sw("fog", "Fog", "#dfe3ea", "smooth"),
      sw("stone-micro", "Stone", "#d9d3cb", "smooth"),
      sw("ink", "Ink", "#2a3142", "smooth"),
      sw("blush-micro", "Blush", "#f0d6dc", "smooth"),
    ],
  },
  {
    id: "flannel-cover",
    name: "Flannel Bedcover",
    category: "bedspreads",
    fabric: "flannel",
    tag: "Winter warm",
    price: 1999,
    sizes: bed,
    summary: "A brushed cover for cold rooms and winter guests.",
    description:
      "Thicker in feeling than the cotton covers, this flannel bedcover is the layer you add when a sheet is not enough and a heavy comforter is too much. The nap is the point. Keep it for the months you actually need it.",
    includes: "1 flannel bedcover",
    features: [
      "Brushed flannel nap",
      "A middle weight between a sheet and a heavy comforter",
      "Winter colours plus a cream",
      "Air it after washing so the nap stays even",
    ],
    colors: [
      sw("plum", "Plum", "#6a3a4a", "flannel"),
      sw("pine", "Pine", "#2f4a3c", "flannel"),
      sw("oat-flannel", "Oat", "#e7d7c4", "flannel"),
      sw("graphite", "Graphite", "#4a4e55", "flannel"),
    ],
  },
  {
    id: "maroon-shaadi",
    name: "Maroon & Gold Shaadi Set",
    category: "ethnic-bedsheets",
    fabric: "satin",
    tag: "Wedding edit",
    price: 3499,
    sizes: bed,
    summary: "Deep maroon satin with a gold paisley, for the wedding bed.",
    description:
      "The wedding bed is seen by a lot of people in a short time, so this set is built to read from the doorway: maroon ground, a gold paisley, and enough pieces to dress the bed without hunting for extras. A name or a date on the pillow can be arranged with the studio on WhatsApp. It is not a button in checkout.",
    includes: "1 bedsheet, 1 bedcover, 2 pillow covers, and 2 cushion covers",
    features: [
      "Maroon satin with a gold paisley study",
      "Sheet, cover, pillows, and two cushions in one set",
      "Made to be seen on the wedding bed and in photographs",
      "Custom lettering is arranged with the studio, not in this checkout",
    ],
    colors: [
      sw("maroon", "Maroon gold", "#6e2433", "paisley"),
      sw("rania", "Rani", "#a33b5b", "paisley"),
      sw("mehndi", "Mehndi", "#8c6a32", "paisley"),
      sw("ivory-gold", "Ivory gold", "#f0e2c8", "paisley"),
    ],
  },
  {
    id: "blush-bridal",
    name: "Blush Bridal Cotton",
    category: "ethnic-bedsheets",
    fabric: "cotton",
    tag: "Wedding edit",
    price: 2899,
    sizes: bed,
    summary: "A softer wedding bed in blush cotton and a small floral.",
    description:
      "Not every wedding bed wants deep red. This cotton set is the lighter ceremony: blush, a small floral, and a full list of pieces so the bed looks complete in family photographs. It is easier to live with after the wedding week than a heavy brocade.",
    includes: "1 bedsheet, 1 bedcover, and 2 pillow covers",
    features: [
      "Blush cotton with a small floral",
      "A lighter wedding bed that is still clearly dressed",
      "Usable after the ceremony, not only on the day",
      "Sheet, cover, and pillow covers together",
    ],
    colors: [
      sw("blush-bridal", "Blush", "#f0cfcb", "floral"),
      sw("peach", "Peach", "#f0d2b8", "floral"),
      sw("lilac-bridal", "Lilac", "#e0d4ea", "floral"),
      sw("white-floral", "White", "#f7f1ea", "floral"),
    ],
  },
  {
    id: "ivory-ceremony",
    name: "Ivory Ceremony Linen",
    category: "ethnic-bedsheets",
    fabric: "linen",
    tag: "Wedding edit",
    price: 3999,
    sizes: bed,
    summary: "Ivory linen for a ceremony that wants texture, not shine.",
    description:
      "Some wedding rooms are already full of flowers and metal. This linen set stays ivory and lets the texture be the decoration. It photographs quietly and sleeps properly once the guests have gone. It is the highest set in the wedding edit because the cloth and the piece count are both fuller.",
    includes: "1 bedsheet, 1 coverlet, 2 pillow covers, and 1 lumbar cushion",
    features: [
      "Ivory washed linen through the set",
      "Texture instead of a heavy print",
      "Includes a lumbar cushion for the front of the bed",
      "A calm choice when the room is already ornate",
    ],
    colors: [
      sw("ivory-linen", "Ivory", "#f3eadc", "linen"),
      sw("champagne-linen", "Champagne", "#e7d3b0", "linen"),
      sw("pale-sage", "Pale sage", "#d5e0d0", "linen"),
      sw("warm-stone", "Warm stone", "#e0d2c4", "linen"),
    ],
  },
  {
    id: "pastel-couple",
    name: "Pastel Couple Set",
    category: "ethnic-bedsheets",
    fabric: "microfiber",
    price: 2499,
    sizes: bed,
    summary: "A pastel set for a couple’s room and a smaller celebration.",
    description:
      "Dots on a light microfiber ground, priced under the linen ceremony set, and complete enough for a reception room or a first flat. It is the wedding-adjacent set for people who want something clearly special and still easy to wash the next month.",
    includes: "1 bedsheet, 1 bedcover, and 2 pillow covers",
    features: [
      "Pastel dot print on microfiber",
      "A smaller celebration, or the bed you come home to",
      "Easier care than linen or heavy satin",
      "Sheet, cover, and pillows in one price",
    ],
    colors: [
      sw("mint-dot", "Mint", "#d7efe4", "dots"),
      sw("sky-dot", "Sky", "#d4e4f5", "dots"),
      sw("lilac-dot", "Lilac", "#e6dff0", "dots"),
      sw("cream-dot", "Cream", "#f6efe2", "dots"),
    ],
  },
  {
    id: "summer-dohar",
    name: "Summer Cotton Dohar",
    category: "single-dohars",
    fabric: "cotton",
    tag: "Bestseller",
    price: 1499,
    sizes: bed,
    summary: "The light cotton quilt you actually use under the AC.",
    description:
      "A dohar is the Indian answer to a room that is cool because of the AC and warm because of the season. This one is cotton, light, and meant to live on the bed from the first hot month until you want something heavier. The single size meets the free-shipping line on its own.",
    includes: "1 cotton dohar",
    features: [
      "Light cotton fill and a cotton face",
      "The layer between a sheet and a comforter",
      "Made for AC rooms and mild nights",
      "Single size is ₹1,499, so shipping on that piece alone is free",
    ],
    colors: [
      sw("ivory-dohar", "Ivory", "#f0e6d6", "weave"),
      sw("sage-dohar", "Sage", "#c5d0bc", "weave"),
      sw("blue-dohar", "Blue", "#c9d6e4", "weave"),
      sw("sand-dohar", "Sand", "#e0c7a4", "weave"),
    ],
  },
  {
    id: "ac-dohar",
    name: "Light AC Dohar",
    category: "single-dohars",
    fabric: "microfiber",
    price: 1199,
    sizes: bed,
    summary: "A thinner dohar for strong air-conditioning.",
    description:
      "Some bedrooms are genuinely cold by 1 a.m. because the AC never cycles off. This microfiber dohar is the thinner one: enough cover to sleep, not enough to overheat if the machine pauses. It is the easiest price in the dohar row.",
    includes: "1 light dohar",
    features: [
      "Thinner than the Summer Cotton Dohar",
      "Microfiber face that dries quickly",
      "For strong AC, not for an open winter night",
      "Single size sits comfortably inside The 1500 Store",
    ],
    colors: [
      sw("cloud-dohar", "Cloud", "#e7ebf0", "smooth"),
      sw("grey-dohar", "Grey", "#cfd3d8", "smooth"),
      sw("navy-dohar", "Navy", "#31445f", "smooth"),
      sw("blush-dohar", "Blush", "#f3ddd9", "smooth"),
    ],
  },
  {
    id: "courtyard-dohar",
    name: "Courtyard Print Dohar",
    category: "double-dohars",
    fabric: "cotton",
    price: 1649,
    sizes: bed,
    summary: "A cotton dohar with an ikat-like courtyard print.",
    description:
      "The same light dohar construction as the summer cotton, with a print that does the work of a bedcover when the dohar is folded at the foot. Ikat-like marks, cotton hand, and a weight you can sleep under.",
    includes: "1 printed cotton dohar",
    features: [
      "Cotton dohar with an ikat-like print",
      "Light enough to sleep under",
      "Looks considered when it is folded on the bed by day",
      "A print option if the plain summer dohar feels too quiet",
    ],
    colors: [
      sw("indigo-ikat", "Indigo", "#d9e0ea", "ikat"),
      sw("madder", "Madder", "#f0d0c8", "ikat"),
      sw("turmeric", "Turmeric", "#f3e2b8", "ikat"),
      sw("leaf-ikat", "Leaf", "#d7e3d4", "ikat"),
    ],
  },
  {
    id: "winter-dohar",
    name: "Quilted Winter Dohar",
    category: "double-dohars",
    fabric: "flannel",
    tag: "Winter warm",
    price: 1899,
    sizes: bed,
    summary: "A quilted, brushed dohar for real cold.",
    description:
      "This is the dohar that stops being a summer layer. The face is flannel, the quilting holds a little more air, and it replaces a comforter in cities where winter is short but sharp. If your room faces a windy side of the building, start here.",
    includes: "1 quilted flannel dohar",
    features: [
      "Brushed face and a quilted body",
      "Warmer than the summer and AC dohars",
      "Still a dohar, not a heavy box comforter",
      "Winter tag, so it is easy to find when the weather turns",
    ],
    colors: [
      sw("wine-quilt", "Wine", "#7a3544", "flannel"),
      sw("forest-quilt", "Forest", "#355544", "flannel"),
      sw("camel", "Camel", "#c9a27a", "flannel"),
      sw("charcoal-quilt", "Charcoal", "#3e4248", "flannel"),
    ],
  },
  {
    id: "all-season",
    name: "All-season Comforter",
    category: "comforters",
    fabric: "microfiber",
    tag: "Bestseller",
    price: 2199,
    sizes: bed,
    summary: "The comforter that can stay on the bed for most of the year.",
    description:
      "An all-season comforter is a middle weight: enough for an AC room in May and a mild December, not a heavy winter quilt. The shell is smooth microfiber so it is simple to wash and put back on the bed the same day in dry weather.",
    includes: "1 comforter",
    features: [
      "Middle weight for AC rooms and mild winters",
      "Smooth microfiber shell",
      "The usual first comforter in the house",
      "Use a cover if you want to wash the outer cloth more often",
    ],
    colors: [
      sw("white-comfort", "White", "#f4f1ea", "smooth"),
      sw("grey-comfort", "Grey", "#d5d8de", "smooth"),
      sw("navy-comfort", "Navy", "#2d3c55", "smooth"),
      sw("sand-comfort", "Sand", "#e6d3b4", "smooth"),
    ],
  },
  {
    id: "hotel-weight",
    name: "Hotel Weight Comforter",
    category: "comforters",
    fabric: "cotton",
    price: 2799,
    sizes: bed,
    summary: "A cotton-shell comforter with the weight of a hotel bed.",
    description:
      "Hotels often use a comforter that looks plump and sleeps a little warmer than a dohar. This is that weight, with a cotton shell so the face feels drier than microfiber. It is the one to choose when the bed should look made even before the cover goes on.",
    includes: "1 cotton-shell comforter",
    features: [
      "Cotton shell, fuller than the all-season microfiber",
      "A hotel-like loft without a shiny face",
      "Warm enough for cool nights, still usable under AC",
      "Shake it out when you make the bed so the fill sits even",
    ],
    colors: [
      sw("ivory-hotel", "Ivory", "#f3eadc", "weave"),
      sw("stone-hotel", "Stone", "#d9d0c4", "weave"),
      sw("sage-hotel", "Sage", "#c9d2c2", "weave"),
      sw("white-hotel", "White", "#f7f4ee", "weave"),
    ],
  },
  {
    id: "heavy-winter",
    name: "Heavy Winter Comforter",
    category: "comforters",
    fabric: "flannel",
    tag: "Winter warm",
    price: 3299,
    sizes: bed,
    summary: "The heavy one, for cold rooms and hill winters.",
    description:
      "This is the comforter we would not ship as someone’s only warm-weather layer. The shell is brushed, the loft is the fullest in the house, and it is meant for cold cities, hill stays, and rooms that do not hold heat. In a hot month, store it.",
    includes: "1 heavy comforter",
    features: [
      "Fullest loft in the comforter row",
      "Brushed shell for the first touch",
      "For cold rooms, not for April in the plains",
      "Give it space in the cupboard so the loft is not crushed all year",
    ],
    colors: [
      sw("burgundy", "Burgundy", "#6b2e3c", "flannel"),
      sw("deep-forest", "Deep forest", "#24382e", "flannel"),
      sw("oatmeal", "Oatmeal", "#e6d5c0", "flannel"),
      sw("ink-winter", "Ink", "#2c3038", "flannel"),
    ],
  },
  {
    id: "satin-box",
    name: "Satin Box Comforter",
    category: "comforters",
    fabric: "satin",
    price: 3599,
    sizes: bed,
    summary: "A box-quilted satin comforter for a formal bed.",
    description:
      "Box quilting keeps the fill in squares so the bed looks even, and the satin face makes it the most formal comforter in the house. It is a strong match for the wedding edit and for a main bedroom that is shown to guests. It is also the top price in this row.",
    includes: "1 box-quilted satin comforter",
    features: [
      "Satin face with box quilting",
      "Fill stays in place so the bed looks even",
      "The formal comforter, closest to the wedding sets",
      "Use a low iron on the reverse only if a square needs it",
    ],
    colors: [
      sw("champagne-box", "Champagne", "#ecd9b8", "sheen"),
      sw("silver", "Silver", "#d5dbe2", "sheen"),
      sw("blush-box", "Blush", "#f0d0d4", "sheen"),
      sw("midnight-box", "Midnight", "#1a2744", "sheen"),
    ],
  },
  {
    id: "cotton-pillow",
    name: "Cotton Pillow Cover Pair",
    category: "pillows-cushions",
    fabric: "cotton",
    price: 549,
    sizes: ["standard"],
    sizeDetail: "A pair of covers, about 18 × 27 inches each.",
    summary: "Two cotton covers for the pillows you already own.",
    description:
      "Most people do not need new pillows. They need covers that match the sheet they just chose. This pair is cotton, in the same colour language as the Everyday Percale, and sold as a pair so the bed does not end up with one new side.",
    includes: "2 pillow covers",
    features: [
      "Sold as a pair",
      "About 18 × 27 inches each",
      "Cotton weave to sit with the cotton sheets",
      "Envelope opening, so there is no zip against the cheek",
    ],
    colors: [
      sw("ivory-p", "Ivory", "#e7dcc8", "weave"),
      sw("sand-p", "Sand", "#d7b58a", "weave"),
      sw("sage-p", "Sage", "#b7c3ae", "weave"),
      sw("indigo-p", "Indigo", "#31456b", "weave"),
    ],
  },
  {
    id: "satin-pillow",
    name: "Satin Pillow Cover Pair",
    category: "pillows-cushions",
    fabric: "satin",
    price: 749,
    sizes: ["standard"],
    sizeDetail: "A pair of covers, about 18 × 27 inches each.",
    summary: "Two satin covers when the bed should match a sheen sheet.",
    description:
      "Put these with the Hotel Satin or the floral satin so the pillows do not break the cloth. The size is the usual Indian pillow, and the pair is priced so you can add it without rethinking the whole set.",
    includes: "2 pillow covers",
    features: [
      "Satin pair for sheen sheets and wedding sets",
      "About 18 × 27 inches each",
      "Envelope opening",
      "Wash cold, with the sheet, on a gentle cycle",
    ],
    colors: [
      sw("champagne-p", "Champagne", "#e4cfaa", "sheen"),
      sw("blush-p", "Blush", "#e3b7be", "sheen"),
      sw("pewter-p", "Pewter", "#c5ced6", "sheen"),
      sw("midnight-p", "Midnight", "#1e2a44", "sheen"),
    ],
  },
  {
    id: "star-pillow",
    name: "Star Pillow Cover Pair",
    category: "pillows-cushions",
    fabric: "kids",
    price: 599,
    sizes: ["standard"],
    sizeDetail: "A pair of covers, about 18 × 27 inches each.",
    summary: "Star covers to match the Little Star sheet.",
    description:
      "The same star study as the Little Star sheet, sold as a pair if you already have pillows and only need the covers changed. They also sit happily on a plain cotton bed when the room belongs to a child and the sheet is still adult-plain.",
    includes: "2 pillow covers",
    features: [
      "Star print, matching the Little Star sheet",
      "A pair, about 18 × 27 inches each",
      "Wash before first use",
      "Listed with Kids as well as pillow covers",
    ],
    colors: [
      sw("sky-p", "Sky", "#8eb7e0", "stars"),
      sw("lemon-p", "Lemon", "#f3e2a2", "stars"),
      sw("lilac-p", "Lilac", "#d7c6e6", "stars"),
      sw("mint-p", "Mint", "#b7dfd0", "stars"),
    ],
  },
  {
    id: "square-cushion",
    name: "Square Cushion Cover",
    category: "cushion-covers",
    fabric: "cotton",
    price: 499,
    sizes: ["standard"],
    sizeDetail: "One square cover, about 16 × 16 inches. The cushion pad is separate.",
    summary: "One square cotton cover with an ikat-like mark.",
    description:
      "A cushion at the front of the bed, or on a chair beside it, is how a room starts to look finished. This cover is cotton, about sixteen inches square, and sold without a pad so you can use one you already have. The print is an ikat-like study.",
    includes: "1 cushion cover",
    features: [
      "About 16 × 16 inches",
      "Cover only — the pad is not included",
      "Cotton with an ikat-like study",
      "A small price, useful with any of the plain sheets",
    ],
    colors: [
      sw("indigo-c", "Indigo", "#d5deea", "ikat"),
      sw("madder-c", "Madder", "#f0d2cb", "ikat"),
      sw("leaf-c", "Leaf", "#d5e4d4", "ikat"),
      sw("gold-c", "Gold", "#f0ddb0", "ikat"),
    ],
  },
  {
    id: "ceremony-lumbar",
    name: "Ceremony Lumbar Cushion",
    category: "cushion-covers",
    fabric: "satin",
    price: 899,
    sizes: ["standard"],
    sizeDetail: "One lumbar cover, about 12 × 22 inches. The pad is separate.",
    summary: "A long satin cushion for the front of a dressed bed.",
    description:
      "The lumbar is the cushion that sits in front of the sleeping pillows and makes a wedding bed or a formal bed look composed in photographs. This cover is satin with a paisley study. The pad is not included.",
    includes: "1 lumbar cushion cover",
    features: [
      "About 12 × 22 inches",
      "Cover only",
      "Satin paisley, in the wedding colour language",
      "Place it in front of the sleeping pillows",
    ],
    colors: [
      sw("maroon-l", "Maroon", "#6e2433", "paisley"),
      sw("ivory-l", "Ivory", "#f0e2c8", "paisley"),
      sw("rani-l", "Rani", "#a33b5b", "paisley"),
      sw("gold-l", "Gold", "#c6a15b", "paisley"),
    ],
  },
  {
    id: "nursery-cloud",
    name: "Nursery Cloud Set",
    category: "trendy-prints",
    fabric: "kids",
    price: 1499,
    sizes: bed,
    summary: "A dotted set for a nursery or a first single bed.",
    description:
      "Dots on a light ground, with a sheet, a duvet cover, and two pillow covers so a child’s bed can be changed as one set. The single size is the one most nurseries need. Double and king are there for a bed the child has grown into, or a bed shared in the room.",
    includes: "1 bedsheet, 1 duvet cover, and 2 pillow covers",
    features: [
      "Dot print, lighter than the star sheet",
      "Sheet, duvet cover, and two pillow covers",
      "Single size is ₹1,499",
      "Wash before the first night",
    ],
    colors: [
      sw("cloud-k", "Cloud", "#e7eef6", "dots"),
      sw("mint-k", "Mint", "#d5f0e4", "dots"),
      sw("lemon-k", "Lemon", "#f8efc4", "dots"),
      sw("lilac-k", "Lilac", "#efe6f6", "dots"),
    ],
  },
  {
    id: "playday",
    name: "Playday Check Cover",
    category: "trendy-prints",
    fabric: "kids",
    price: 1699,
    sizes: bed,
    summary: "A check duvet cover for a bed that gets played on.",
    description:
      "Checks hide the ordinary chaos of a child’s room better than a plain cloth, and they still look like a decision rather than a cartoon. This is a duvet cover with pillow covers, to go over a comforter you already own or over the all-season comforter in white.",
    includes: "1 duvet cover and 2 pillow covers",
    features: [
      "Check print on a kids cloth",
      "Duvet cover, not the comforter itself",
      "Two pillow covers included",
      "A clear match for a plain comforter",
    ],
    colors: [
      sw("blue-check", "Blue check", "#d5e4f4", "check"),
      sw("green-check", "Green check", "#d7ead8", "check"),
      sw("red-check", "Red check", "#f4d6d4", "check"),
      sw("sand-check", "Sand check", "#f3e6cf", "check"),
    ],
  }
];

export const heroPick: Record<FabricId, string> = {
  cotton: "cotton-percale",
  satin: "hotel-satin",
  linen: "washed-linen",
  microfiber: "easy-micro",
  flannel: "winter-flannel",
  kids: "little-star",
};

export function categoryInfo(id: string) {
  return (
    categoryMeta[id as CategoryId] ?? {
      label: id
        .split("-")
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" "),
      href: `/${id}`,
      noun: "piece",
    }
  );
}

export function getProduct(id: string, list: Product[] = products) {
  return list.find((product) => product.id === id);
}

export function productSizes(product: Product): SizeId[] {
  return product.sizes ?? bed;
}

export function heroLook(fabric: FabricId, list: Product[] = products) {
  const product = getProduct(heroPick[fabric], list);
  if (!product) {
    throw new Error(`Missing hero cloth for ${fabric}`);
  }
  return { product, color: product.colors[0] };
}

export function productsFor(view: ShopView, list: Product[] = products) {
  if (view === "store") return list.filter((product) => product.price <= 1500);
  return list.filter((product) => product.category === view);
}

export function relatedProducts(product: Product, list: Product[] = products) {
  return list
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 3);
}

function normalizeSearch(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function searchHaystack(product: Product) {
  const category = categoryInfo(product.category);
  const sizes = productSizes(product);
  return normalizeSearch(
    [
      product.name,
      product.summary,
      product.description,
      product.includes,
      product.category,
      category.label,
      category.noun,
      product.tag ?? "",
      fabricMeta[product.fabric].label,
      product.sizeDetail ?? "",
      ...product.colors.map((color) => color.name),
      ...sizes.map((size) => sizeMeta[size].label),
      ...product.features,
    ].join(" "),
  );
}

export function searchProducts(query: string, list: Product[] = products) {
  const needle = normalizeSearch(query);
  if (needle.length < 2) return [];
  const tokens = needle.split(" ").filter((token) => token.length >= 2);
  if (tokens.length === 0) return [];

  return list
    .map((product) => {
      const haystack = searchHaystack(product);
      const name = normalizeSearch(product.name);
      const matched = tokens.every((token) => haystack.includes(token));
      if (!matched) return null;
      let score = 0;
      if (name === needle) score += 80;
      else if (name.startsWith(needle)) score += 50;
      else if (name.includes(needle)) score += 30;
      score += tokens.filter((token) => name.includes(token)).length * 8;
      if ((product.stock ?? 10) > 0) score += 2;
      return { product, score };
    })
    .filter((row): row is { product: Product; score: number } => row !== null)
    .sort((a, b) => b.score - a.score || a.product.name.localeCompare(b.product.name))
    .map((row) => row.product);
}

export function tagTone(tag?: string) {
  if (tag === "Winter warm") return "warm";
  if (tag === "Wedding edit") return "gold";
  return "ink";
}
