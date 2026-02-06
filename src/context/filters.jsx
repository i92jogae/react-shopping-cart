import { createContext, useState } from "react";

// 1. Crear el contexto | Este es el que tenemos que consumir desde nuestros componentes
export const FiltersContext = createContext()

// 2. Crear el Provider, para proveer el contexto de este modoo usamos children para posteriormente poder envolver nuestra app
export function FiltersProvider ({ children }) {
  const [filters, setFilters] = useState({
    category: 'all',
    minPrice: 0
  })
  return (
    <FiltersContext.Provider value={{filters, setFilters}}>
      {children}
    </FiltersContext.Provider>
  )
}