import { createContext, useContext, useMemo } from "react";
import useLocalStorage from "../utils/useLocalStorage";
import destinations from "../data/destinations.json";

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const [stored, setStored] = useLocalStorage("stp_favorites", [], Array.isArray);
  // clean list: unique ids that exist in the data
  const favorites = useMemo(
    () => [...new Set(stored)].filter(id => destinations.some(d => d.id === id)),
    [stored]
  );
  const isFavorite = id => favorites.includes(id);
  const toggleFavorite = id =>
    setStored(prev => {
      const clean = [...new Set(prev)];
      return clean.includes(id) ? clean.filter(x => x !== id) : [...clean, id];
    });

  return (
    <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites must be used inside FavoritesProvider");
  return ctx;
}