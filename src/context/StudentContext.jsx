import { createContext, useState } from "react";

export const StudentContext = createContext();

export function StudentProvider({ children }) {
  const [favourites, setFavourites] = useState([]);

  function addToFavourite(student) {
    const exists = favourites.some((fav) => fav.id === student.id);
    if (!exists) {
      setFavourites([...favourites, student]);
    }
  }

  function removeFromFavourite(id) {
    setFavourites(favourites.filter((student) => student.id !== id));
  }

  return (
    <StudentContext.Provider
      value={{ favourites, addToFavourite, removeFromFavourite }}
    >
      {children}
    </StudentContext.Provider>
  );
}
