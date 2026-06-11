export type FoodCategory = "starters" | "mains" | "desserts" | "drinks";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: FoodCategory;
  image: string;
  isChefRecommendation?: boolean;
  pairing?: string;
}

export interface DiningExperience {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  capacity: string;
  vibe: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  comment: string;
  rating: number;
  date: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "culinary" | "ambience" | "curations";
  image: string;
}

export interface ReservationData {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: number;
  specialRequest?: string;
}
