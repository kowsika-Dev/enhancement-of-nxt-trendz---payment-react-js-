// Write your code here
import CartContext from '../../context/CartContext'

import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value

      let total = 0

      cartList.forEach(each => {
        total += each.quantity * each.price
      })

      return (
        <div className="total-order-container">
          <div>
            <h1>
              <span>Order Total:</span> Rs {total}/-
            </h1>
            <p>{cartList.length} items in cart</p>

            <button type="button" className="checkput-button">
              Checkout
            </button>
          </div>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
