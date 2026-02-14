export type Car = {
  id: number; name: string; year: string; category: string;
  image: string; tag: string | null; available: boolean; pricePerDay: number;
  specs: { speed: string; transmission: string; fuel: string; seats: string };
};


