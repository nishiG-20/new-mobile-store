import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ThemeState {
  isDarkMode: boolean;
}

const initialState: ThemeState = {
  isDarkMode: true, // Default to dark mode
};

// Load theme from localStorage
const loadThemeFromStorage = (): boolean => {
  try {
    const savedTheme = localStorage.getItem('darkMode');
    return savedTheme !== null ? JSON.parse(savedTheme) : true;
  } catch (error) {
    console.error('Error loading theme from storage:', error);
    return true;
  }
};

// Save theme to localStorage
const saveThemeToStorage = (isDarkMode: boolean) => {
  try {
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
  } catch (error) {
    console.error('Error saving theme to storage:', error);
  }
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    initializeTheme: (state) => {
      state.isDarkMode = loadThemeFromStorage();
    },
    toggleTheme: (state) => {
      state.isDarkMode = !state.isDarkMode;
      saveThemeToStorage(state.isDarkMode);
    },
    setTheme: (state, action: PayloadAction<boolean>) => {
      state.isDarkMode = action.payload;
      saveThemeToStorage(state.isDarkMode);
    },
  },
});

export const { 
  initializeTheme, 
  toggleTheme, 
  setTheme 
} = themeSlice.actions;

export default themeSlice.reducer;
