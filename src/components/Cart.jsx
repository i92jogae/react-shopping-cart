import { useId } from 'react'
import { ClearCartIcon, RemoveFromCartIcon, CartIcon } from './Icons.jsx'
import './Cart.css'
import { useCart } from '../hooks/useCart.js'

function CartItem({ image, title, price, quantity, addToCart}) {
  return (
    <li>
      <img src={image} alt="Mochila" />
      <div>
        {title} - <strong>${price}</strong>
      </div>

      <footer>
        <small>
          Qty: <strong>{quantity}</strong>
        </small>
        <button onClick={addToCart}>+</button>
      </footer>
    </li>
  )
}

export function Cart () {
  const cartCheckBoxId = useId()
  const { cart, addToCart, clearCart } = useCart()

  return (
    <>
      <label className='cart-button' htmlFor={cartCheckBoxId}>
        <CartIcon />
      </label>
      <input id={cartCheckBoxId} type="checkbox" hidden/>
      <aside className='cart'>
        <div className='cart-container'>
          <ul>
            { cart.map(product => (
              <CartItem key={product.id} {...product} addToCart={() => addToCart(product)}/>
            ))}
          </ul>
        </div>
        <button className='clear-cart-button' onClick={() => clearCart()}>
          <ClearCartIcon/>
        </button>
      </aside>
    </>
  )
}