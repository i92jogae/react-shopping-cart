import { Filters } from "./Filters";
import './Header.css';

export function Header () {
  return (
    <header>
      <h1>
        React Shop
      </h1>
      <Filters/>
    </header>
  )  
}