import { create } from 'zustand';
import { WalletToken } from '@/types';

interface WalletState {
  balance: number;
  tokens: WalletToken[];
  setBalance: (balance: number) => void;
  setTokens: (tokens: WalletToken[]) => void;
  addToken: (token: WalletToken) => void;
  getTotalValue: () => number;
}

export const useWalletStore = create<WalletState>((set, get) => ({
  balance: 150.75,
  tokens: [
    {
      id: '1',
      userId: 'user1',
      tokenName: 'Heirloom Tomatoes',
      symbol: 'HTOM',
      quantity: 500,
      imageUrl: 'https://images.pexels.com/photos/5633489/pexels-photo-5633489.jpeg',
      description: 'Premium organic heirloom tomatoes from local farm',
      value: 850.5,
      createdAt: new Date().toISOString(),
    },
    {
      id: '2',
      userId: 'user1',
      tokenName: 'Organic Carrots',
      symbol: 'OCAR',
      quantity: 300,
      imageUrl: 'https://images.pexels.com/photos/4428516/pexels-photo-4428516.jpeg',
      description: 'Fresh organic carrots harvested weekly',
      value: 450.25,
      createdAt: new Date().toISOString(),
    },
    {
      id: '3',
      userId: 'user1',
      tokenName: 'Dinosaur Kale',
      symbol: 'DKLE',
      quantity: 200,
      imageUrl: 'https://images.pexels.com/photos/5407882/pexels-photo-5407882.jpeg',
      description: 'Nutrient-rich dinosaur kale',
      value: 320.0,
      createdAt: new Date().toISOString(),
    },
  ],
  setBalance: (balance: number) => set({ balance }),
  setTokens: (tokens: WalletToken[]) => set({ tokens }),
  addToken: (token: WalletToken) => set((state) => ({ tokens: [...state.tokens, token] })),
  getTotalValue: () => {
    const { tokens } = get();
    return tokens.reduce((sum, token) => sum + token.value, 0);
  },
}));
