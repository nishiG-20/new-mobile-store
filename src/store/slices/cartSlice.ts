import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface CartItem {
  id: number;
  brand: string;
  model: string;
  price: number;
  image: string;
  quantity: number;
  ram: string;
  storage: string;
  camera: {
    rear: string;
    front: string;
  };
  battery: string;
  display: string;
  os: string;
  connectivity: string[];
}

interface CartState {
  items: CartItem[];
  userId: string | null;
}

const initialState: CartState = {
  items: [],
  userId: null,
};

// Load cart from localStorage
const loadCartFromStorage = (userId: string): CartItem[] => {
  try {
    const savedCart = localStorage.getItem(`cart_${userId}`);
    return savedCart ? JSON.parse(savedCart) : [];
  } catch (error) {
    console.error('Error loading cart from storage:', error);
    return [];
  }
};

// Save cart to localStorage
const saveCartToStorage = (userId: string, items: CartItem[]) => {
  try {
    localStorage.setItem(`cart_${userId}`, JSON.stringify(items));
  } catch (error) {
    console.error('Error saving cart to storage:', error);
  }
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    setUserId: (state, action: PayloadAction<string>) => {
      state.userId = action.payload;
      // Load cart items for this user
      state.items = loadCartFromStorage(action.payload);
    },
    addToCart: (state, action: PayloadAction<Omit<CartItem, 'quantity'>>) => {
      if (!state.userId) return;

      const existingItem = state.items.find(item => item.id === action.payload.id);
      
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
      
      // Save to localStorage
      saveCartToStorage(state.userId, state.items);
    },
    removeFromCart: (state, action: PayloadAction<number>) => {
      if (!state.userId) return;

      state.items = state.items.filter(item => item.id !== action.payload);
      
      // Save to localStorage
      saveCartToStorage(state.userId, state.items);
    },
    updateQuantity: (state, action: PayloadAction<{ id: number; quantity: number }>) => {
      if (!state.userId) return;

      const { id, quantity } = action.payload;
      
      if (quantity <= 0) {
        state.items = state.items.filter(item => item.id !== id);
      } else {
        const item = state.items.find(item => item.id === id);
        if (item) {
          item.quantity = quantity;
        }
      }
      
      // Save to localStorage
      saveCartToStorage(state.userId, state.items);
    },
    clearCart: (state) => {
      if (!state.userId) return;

      state.items = [];
      
      // Save to localStorage
      saveCartToStorage(state.userId, state.items);
    },
    clearUserSession: (state) => {
      state.items = [];
      state.userId = null;
    },
  },
});

export const { 
  setUserId, 
  addToCart, 
  removeFromCart, 
  updateQuantity, 
  clearCart, 
  clearUserSession 
} = cartSlice.actions;

export default cartSlice.reducer;
