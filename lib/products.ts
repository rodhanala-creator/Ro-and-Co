export type StudioProduct = {
  name: string;
  description: string;
  status: string;
  url?: string;
};

// Only link to a product after its public page is verified.
export const products: StudioProduct[] = [
  {
    name: "ROLU",
    description: "A Mac tool for getting live meeting captions into the text field you choose without taking screenshots or copying lines by hand. ROLU inserts the text; it never presses Send for you.",
    status: "In development",
  },
];
