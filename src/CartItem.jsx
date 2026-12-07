import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import './CartItem.css';

function CartItem({ onContinueShopping }) {
    const dispatch = useDispatch();
    const cart = useSelector((state) => state.cart.items);

    // Total cost of all items in the cart
    const calculateTotalAmount = () => {
        let total = 0;
        cart.forEach((item) => {
            const unitPrice = parseFloat(item.cost.substring(1));
            total += unitPrice * item.quantity;
        });
        return total.toFixed(2);
    };

    // Subtotal for a single plant type
    const calculateTotalCost = (item) => {
        const unitPrice = parseFloat(item.cost.substring(1));
        return (unitPrice * item.quantity).toFixed(2);
    };

    // Total number of plants in the cart
    const totalPlants = cart.reduce((sum, item) => sum + item.quantity, 0);

    const handleContinueShopping = (e) => {
        e.preventDefault();
        onContinueShopping(e);
    };

    const handleCheckoutShopping = (e) => {
        alert('Functionality to be added for future reference');
    };

    const handleIncrement = (item) => {
        dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
    };

    const handleDecrement = (item) => {
        if (item.quantity > 1) {
            dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
        } else {
            // Quantity would drop to 0, so remove the plant from the cart
            dispatch(removeItem(item.name));
        }
    };

    const handleRemove = (item) => {
        dispatch(removeItem(item.name));
    };

    return (
        <div className="cart-container">
            <h2>Shopping Cart</h2>

            {cart.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <>
                    <div className="cart-items">
                        {cart.map((item) => (
                            <div className="cart-item" key={item.name}>
                                <img
                                    className="cart-item-image"
                                    src={item.image}
                                    alt={item.name}
                                />
                                <div className="cart-item-details">
                                    <div className="cart-item-name">{item.name}</div>
                                    <div className="cart-item-unit-price">{item.cost}</div>
                                    <div className="cart-item-quantity">
                                        <button
                                            className="cart-item-button"
                                            onClick={() => handleDecrement(item)}
                                        >
                                            -
                                        </button>
                                        <span className="cart-item-count">{item.quantity}</span>
                                        <button
                                            className="cart-item-button"
                                            onClick={() => handleIncrement(item)}
                                        >
                                            +
                                        </button>
                                    </div>
                                    <div className="cart-item-subtotal">
                                        Subtotal: ${calculateTotalCost(item)}
                                    </div>
                                    <button
                                        className="cart-item-delete"
                                        onClick={() => handleRemove(item)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="cart-summary">
                        <div className="total-plants">Total plants: {totalPlants}</div>
                        <div className="total-cost">Total cost: ${calculateTotalAmount()}</div>
                    </div>
                </>
            )}

            <div className="cart-actions">
                <button className="continue-shopping-btn" onClick={handleContinueShopping}>
                    Continue Shopping
                </button>
                <button className="checkout-btn" onClick={handleCheckoutShopping}>
                    Checkout
                </button>
            </div>
        </div>
    );
}

export default CartItem;