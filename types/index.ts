export interface Batch {
  id: string;
  producerId: string;
  cropType: string;
  variety: string;
  quantity: number;
  unit: string;
  plantedDate: string;
  estimatedHarvestDate: string;
  growthPercentage: number;
  status: 'seedling' | 'planting' | 'growth' | 'harvest' | 'harvested';
  imageUrl?: string;
  organic: boolean;
  certification?: string;
  createdAt: string;
  updatedAt: string;
}

export interface TimelineEvent {
  id: string;
  batchId: string;
  stage: string;
  description: string;
  timestamp: string;
  location: {
    latitude: number;
    longitude: number;
    name: string;
  };
  documents?: Array<{
    id: string;
    name: string;
    url: string;
    type: string;
  }>;
  verifiedBy?: string;
  verificationStatus: 'pending' | 'verified' | 'rejected';
}

export interface MarketplaceItem {
  id: string;
  batchId: string;
  producerId: string;
  productName: string;
  cropType: string;
  quantity: number;
  unit: string;
  pricePerUnit: number;
  imageUrl: string;
  farmName: string;
  harvestDate: string;
  certification: string[];
  organic: boolean;
  rating: number;
  reviewCount: number;
  available: boolean;
  createdAt: string;
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  type: 'producer' | 'consumer';
  avatar?: string;
  verified: boolean;
  walletAddress?: string;
  location?: string;
  bio?: string;
  createdAt: string;
  updatedAt: string;
}

export interface WalletToken {
  id: string;
  userId: string;
  tokenName: string;
  symbol: string;
  quantity: number;
  imageUrl: string;
  description?: string;
  value: number;
  createdAt: string;
}

export interface Task {
  id: string;
  batchId: string;
  title: string;
  description: string;
  dueDate: string;
  priority: 'low' | 'medium' | 'high';
  completed: boolean;
  createdAt: string;
}

export type Theme = 'light' | 'dark' | 'system';
