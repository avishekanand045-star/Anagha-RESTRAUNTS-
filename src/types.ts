export type DietaryType = 'veg' | 'non-veg' | 'egg';
export type SpiceLevel = 'mild' | 'medium' | 'hot' | 'chef-special';

export interface MenuItem {
  id: string;
  name: string;
  hindiName?: string;
  description: string;
  price: number;
  category: string;
  dietary: DietaryType;
  isBestseller?: boolean;
  isChefSpecial?: boolean;
  spiceLevel?: SpiceLevel;
  image?: string;
  calories?: string;
  portionSize?: string;
  tags?: string[];
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  specialInstructions?: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  role?: string;
  rating: number;
  comment: string;
  date: string;
  dishRecommended?: string;
  verified?: boolean;
}

export interface ReservationBooking {
  id: string;
  name: string;
  phone: string;
  email?: string;
  guests: number;
  date: string;
  time: string;
  seatingArea: 'main-ac' | 'family-cabin' | 'student-corner' | 'celebration-zone';
  occasion?: string;
  specialRequest?: string;
  status: 'confirmed' | 'pending';
  createdAt: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'ambiance' | 'food' | 'desserts' | 'celebration';
  imageUrl: string;
  description?: string;
}
