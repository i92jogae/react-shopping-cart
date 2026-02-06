import { useId } from 'react'
import { useFilters } from '../hooks/useFilters';
import './Filters.css'

export function Filters () {
  const { filters, setFilters } = useFilters()
  const minPriceFilterId = useId();
  const categoryFilterId = useId();

  const handleChangeMinPrice = () => {
    // IMPORTANTE Es mala práctica tener dos estados diferentes para un mismo valor (minPrice), tenemos uno local en este componente 
    // y el global del context, es esencial tener una sola fuente de la verdad para evitar muchas complicaciones, por ejemplo que un
    // estado se inicialice con un valor diferente del otro, y la lógica tenga en cuenta un valor inicial pero se muestre otra.
    // MALA PRÁCTICA -> setMinPrice(event.target.value)
    setFilters(prevState => ({
      ... prevState,
      minPrice: event.target.value
    }))
  }

  const handleChangeCategory = () => {
    setFilters(prevState => ({
      ... prevState,
      category: event.target.value
    }))
  }
  return (
    <section className="filters">
      <div>
        <label htmlFor={minPriceFilterId}>Price starting from: </label>
        <input 
          type="range" 
          id={minPriceFilterId}
          min="0"
          max="1000"
          onChange={handleChangeMinPrice}
          value={filters.minPrice}
        />
        <span>${filters.minPrice}</span>
      </div>
      <div>
        <label htmlFor={categoryFilterId}>Category</label>
        <select id={categoryFilterId} onChange={handleChangeCategory}>
          <option value="all">All</option>
          <option value="men's clothing">men's clothing</option>
          <option value="jewelery">jewelery</option>
          <option value="electronics">electronics</option>
          <option value="women's clothing">women's clothing</option>
        </select>
      </div>
    </section>
  )
}