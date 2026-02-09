import { useEffect, useState } from 'react'
import { Products } from './components/Products'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { useFilters } from './hooks/useFilters'
import { Cart } from './components/Cart'
import { CartProvider } from './context/cart'
const URL_FAKEAPI_SHOPPING_CART = 'https://dummyjson.com/products?limit=95'

function App() {
  const [products, setProducts] = useState([])
  const {filterProducts} = useFilters()
  
  useEffect(() => {
    fetch(URL_FAKEAPI_SHOPPING_CART)
      .then(response => response.json())
      .then(data => {
        console.log(data)
        setProducts(data.products)})
  }, [])

  const filteredProducts = filterProducts(products)
  return (
    <CartProvider>
      <Header />
      <Cart />
      <Products products={filteredProducts}/>
      <Footer/>
    </CartProvider>
  )
}

export default App