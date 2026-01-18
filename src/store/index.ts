import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Theme, Language, PropertyFilters, Property } from '@/types';

// Theme Store
interface ThemeState {
  theme: Theme;
  simpleMode: boolean;
  setTheme: (theme: Theme) => void;
  toggleSimpleMode: () => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: 'system',
      simpleMode: false,
      setTheme: (theme) => set({ theme }),
      toggleSimpleMode: () => set((state) => ({ simpleMode: !state.simpleMode })),
    }),
    {
      name: 'cribliv-theme',
    }
  )
);

// Language Store
interface LanguageState {
  language: Language;
  setLanguage: (language: Language) => void;
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      language: 'en',
      setLanguage: (language) => set({ language }),
    }),
    {
      name: 'cribliv-language',
    }
  )
);

// Filter Store
interface FilterState {
  filters: PropertyFilters;
  setFilters: (filters: PropertyFilters) => void;
  updateFilter: <K extends keyof PropertyFilters>(key: K, value: PropertyFilters[K]) => void;
  resetFilters: () => void;
}

const initialFilters: PropertyFilters = {};

export const useFilterStore = create<FilterState>()((set) => ({
  filters: initialFilters,
  setFilters: (filters) => set({ filters }),
  updateFilter: (key, value) =>
    set((state) => ({
      filters: { ...state.filters, [key]: value },
    })),
  resetFilters: () => set({ filters: initialFilters }),
}));

// Favorites Store
interface FavoritesState {
  favorites: string[];
  addFavorite: (propertyId: string) => void;
  removeFavorite: (propertyId: string) => void;
  isFavorite: (propertyId: string) => boolean;
  clearFavorites: () => void;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],
      addFavorite: (propertyId) =>
        set((state) => ({
          favorites: [...state.favorites, propertyId],
        })),
      removeFavorite: (propertyId) =>
        set((state) => ({
          favorites: state.favorites.filter((id) => id !== propertyId),
        })),
      isFavorite: (propertyId) => get().favorites.includes(propertyId),
      clearFavorites: () => set({ favorites: [] }),
    }),
    {
      name: 'cribliv-favorites',
    }
  )
);

// Comparison Store
interface ComparisonState {
  compareList: Property[];
  addToCompare: (property: Property) => void;
  removeFromCompare: (propertyId: string) => void;
  isInCompare: (propertyId: string) => boolean;
  clearCompare: () => void;
}

export const useComparisonStore = create<ComparisonState>()((set, get) => ({
  compareList: [],
  addToCompare: (property) =>
    set((state) => {
      if (state.compareList.length >= 3) return state;
      if (state.compareList.find((p) => p.id === property.id)) return state;
      return { compareList: [...state.compareList, property] };
    }),
  removeFromCompare: (propertyId) =>
    set((state) => ({
      compareList: state.compareList.filter((p) => p.id !== propertyId),
    })),
  isInCompare: (propertyId) => get().compareList.some((p) => p.id === propertyId),
  clearCompare: () => set({ compareList: [] }),
}));

// Auth Store
interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  userType: 'tenant' | 'owner' | 'both';
  profileCompleted: boolean;
  isVerified: boolean;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (token: string) => void;
  setUser: (user: User) => void;
  logout: () => void;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      login: (_token) => set({ isAuthenticated: true }),
      setUser: (user) => set({ user }),
      logout: () => set({ user: null, isAuthenticated: false }),
      setLoading: (loading) => set({ isLoading: loading }),
    }),
    {
      name: 'cribliv-auth',
    }
  )
);

// Search Store
interface SearchState {
  searchQuery: string;
  searchType: 'home' | 'pg';
  recentSearches: string[];
  setSearchQuery: (query: string) => void;
  setSearchType: (type: 'home' | 'pg') => void;
  addRecentSearch: (query: string) => void;
  clearRecentSearches: () => void;
}

export const useSearchStore = create<SearchState>()(
  persist(
    (set, get) => ({
      searchQuery: '',
      searchType: 'home',
      recentSearches: [],
      setSearchQuery: (query) => set({ searchQuery: query }),
      setSearchType: (type) => set({ searchType: type }),
      addRecentSearch: (query) =>
        set((state) => {
          const filtered = state.recentSearches.filter((s) => s !== query);
          return { recentSearches: [query, ...filtered].slice(0, 5) };
        }),
      clearRecentSearches: () => set({ recentSearches: [] }),
    }),
    {
      name: 'cribliv-search',
    }
  )
);
