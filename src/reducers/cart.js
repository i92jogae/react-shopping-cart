// A continuación usaremos useReducer esto nos permite aislar la lógica de actualización del estado (cart) y reutilizarlo si fuera necesario 
export const cartInitialState = JSON.parse(window.localStorage.getItem('cart')) || []

export const updateLocalStorage = state => {
  window.localStorage.setItem('cart', JSON.stringify(state))
}
export const cartReducer = (state, action) => {
  const { type: actionType, payload: actionPayload } = action
  switch (actionType) {
    case 'ADD_TO_CART': {
      // Miramos si el producto ya está en el carrito para aumentar la cantidad en caso afirmativo
      // PRIMERA FORMA:
      const { id } = actionPayload
      const productInCartIndex = state.findIndex(item => item.id === id)

      if (productInCartIndex >= 0) {
        const newState = structuredClone(state) // Devuelve una copia profunda
        newState[productInCartIndex].quantity += 1
        updateLocalStorage(newState)
        return newState
      } 

      // SEGUNDA FORMA:
      
      // Si el producto no está en el carrito lo añadimos
      const newState = [
        ...state,
        {
          ...actionPayload, 
          quantity: 1
        }
      ]
      updateLocalStorage(newState)
      return newState
    }

    case 'REMOVE_FROM_CART': {
      const { id } = actionPayload
      const newState = state.filter(item => item.id !== id)
      updateLocalStorage(newState)
      return newState
    }

    case 'CLEAR_CART': {
      updateLocalStorage([])
      return []
    }
  }
  return state
}