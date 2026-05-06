export type ItemType = 'top' | 'bottom' | 'shoes' | 'outerwear' | 'accessory';
export type Occasion = 'casual' | 'formal' | 'party' | 'sport';
export type WeatherType = 'hot' | 'cold' | 'rainy' | 'all';

export interface WardrobeItem {
  id: string;
  userId: string;
  imageUrl: string | null;
  type: ItemType;
  category: string;
  color: string;
  occasion: Occasion;
  weather: WeatherType;
  isFavorite?: boolean;
  createdAt: any;
}

export interface Outfit {
  id: string;
  userId: string;
  date: string;
  itemIds: string[];
  occasion: Occasion;
  weather: WeatherType;
  createdAt: any;
}

export interface UserProfile {
  userId: string;
  email: string;
  displayName: string | null;
  photoURL: string | null;
  createdAt: any;
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  }
}
