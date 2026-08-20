export type SizeGuide = {
  title: string;
  description: string;
  columns: string[];
  rows: string[][];
};

export const sizeGuides: SizeGuide[] = [
  {
    title: "Regular Tee",
    description: "Relaxed everyday tee measurements in inches.",
    columns: ["Size", "Length", "Width"],
    rows: [
      ["S", "27", "20"],
      ["M", "28", "21"],
      ["L", "29", "22"],
      ["XL", "30", "23"],
      ["XXL", "31", "24"]
    ]
  },
  {
    title: "Box Fit Tee",
    description: "Shorter body, wider frame, and dropped shoulder measurements in inches.",
    columns: ["Size", "Length", "Width", "Shoulder", "Sleeve"],
    rows: [
      ["S", "26.5", "21", "18.5", "8.5"],
      ["M", "27.5", "22", "19.5", "9"],
      ["L", "28.5", "23", "20.5", "9.5"],
      ["XL", "29.5", "24", "21.5", "10"]
    ]
  },
  {
    title: "Long Sleeve",
    description: "Long-sleeve top measurements in inches.",
    columns: ["Size", "Length", "Width", "Sleeve Length"],
    rows: [
      ["S", "26.5", "20", "23"],
      ["M", "27.5", "21", "23.5"],
      ["L", "28.5", "22", "24"],
      ["XL", "29.5", "23", "24.5"]
    ]
  }
];

export const sizeGuideNotes = [
  "Measurements are taken on a flat garment.",
  "Allow a half-inch tolerance due to fabric and production movement.",
  "Wash inside out and hang dry to preserve print quality."
];
