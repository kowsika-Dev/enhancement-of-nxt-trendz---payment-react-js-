// Write your code here
import {Component} from 'react'

import Popup from 'reactjs-popup'

import {IoMdClose} from 'react-icons/io'

import CartContext from '../../context/CartContext'

import './index.css'

class CartSummary extends Component {
  state = {isConfirmButtonDisabled: true, isOrderPlaced: false}

  onSelectPayment = event => {
    if (event.target.id === 'cash-on-delivery') {
      this.setState({isConfirmButtonDisabled: false})
    } else {
      this.setState({isConfirmButtonDisabled: true})
    }
  }

  onClickConfirm = () => {
    this.setState({isOrderPlaced: true})
  }

  render() {
    const {isConfirmButtonDisabled, isOrderPlaced} = this.state

    return (
      <CartContext.Consumer>
        {value => {
          const {cartList} = value

          let total = 0

          cartList.forEach(each => {
            total += each.quantity * each.price
          })

          return (
            <div className="total-order-container">
              <div className="popup-container">
                <h1 className="total-order">
                  <span className="total-order">Order Total:</span> Rs {total}
                  /-
                </h1>
                <p>{cartList.length} items in cart</p>

                <div className="">
                  <Popup
                    modal
                    trigger={
                      <button type="button" className="checkout-button">
                        Checkout
                      </button>
                    }
                  >
                    {close => (
                      <div className="popup-card">
                        <button
                          onClick={() => close()}
                          className="close-btn"
                          type="button"
                        >
                          <IoMdClose className="close-icon" />
                        </button>

                        {isOrderPlaced ? (
                          <div className="success-message">
                            <p>Your order has been placed successfully</p>
                          </div>
                        ) : (
                          <div>
                            <h1>Payment Method</h1>
                            <div className="payment-summary-container">
                              <p>Total items: {cartList.length}</p>
                              <p>Total Amount: Rs {total}/-</p>
                            </div>

                            <div className="payment-options-div">
                              <div className="payment-option">
                                <input
                                  type="radio"
                                  id="credit-card"
                                  disabled
                                  className="radio"
                                  name="payment"
                                  onChange={this.onSelectPayment}
                                />
                                <label htmlFor="credit-card">Credit Card</label>
                              </div>

                              <div className="payment-option">
                                <input
                                  type="radio"
                                  id="net-banking"
                                  disabled
                                  className="radio"
                                  name="payment"
                                  onChange={this.onSelectPayment}
                                />
                                <label htmlFor="net-banking">Net Banking</label>
                              </div>

                              <div className="payment-option">
                                <input
                                  type="radio"
                                  id="debit-card"
                                  disabled
                                  className="radio"
                                  name="payment"
                                  onChange={this.onSelectPayment}
                                />
                                <label htmlFor="debit-card">Debit Card</label>
                              </div>

                              <div className="payment-option">
                                <input
                                  type="radio"
                                  id="cash-on-delivery"
                                  selected
                                  className="radio"
                                  name="payment"
                                  onChange={this.onSelectPayment}
                                />
                                <label htmlFor="cash-on-delivery">
                                  Cash on Delivery
                                </label>
                              </div>
                            </div>

                            <div className="confirm-order-button-container">
                              <button
                                disabled={isConfirmButtonDisabled}
                                type="button"
                                className="confirm-button"
                                onClick={this.onClickConfirm}
                              >
                                Confirm Order
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </Popup>
                </div>
              </div>
            </div>
          )
        }}
      </CartContext.Consumer>
    )
  }
}
export default CartSummary
