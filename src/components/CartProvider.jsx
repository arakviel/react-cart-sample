import React, { useReducer } from 'react'
import { CartContext } from '../context/CartContext'
import { ActionTypes } from '../actions/cartActions'

const initialState = {
    items: [],
    totalAmount: 0,
    discount: 0,
}

const calculateTotal = (items) => {
    return items.reduce((total, item) => total + item.price * item.quantity, 0)
}

const cartReducer = (state, { type, payload }) => {
    switch (type) {
        case ActionTypes.ADD_TO_CART: {
            const existingItem = state.items.find((item) => item.id === payload.id)
            let updatedItems
            if (existingItem) {
                updatedItems = state.items.map((item) =>
                    item.id === payload.id ? { ...item, quantity: item.quantity + 1 } : item,
                )
            } else {
                updatedItems = [...state.items, { ...payload, quantity: 1 }]
            }
            const newTotal = calculateTotal(updatedItems)
            return {
                ...state,
                items: updatedItems,
                totalAmount: newTotal - (newTotal * state.discount) / 100,
            }
        }
        case ActionTypes.REMOVE_FROM_CART: {
            const updatedItems = state.items.filter((item) => item.id !== payload.id)
            const newTotal = calculateTotal(updatedItems)
            return {
                ...state,
                items: updatedItems,
                totalAmount: newTotal - (newTotal * state.discount) / 100,
            }
        }
        case ActionTypes.UPDATE_QUANTITY: {
            const updatedItems = state.items.map((item) =>
                item.id === payload.id ? { ...item, quantity: payload.quantity } : item,
            )
            const newTotal = calculateTotal(updatedItems)
            return {
                ...state,
                items: updatedItems,
                totalAmount: newTotal - (newTotal * state.discount) / 100,
            }
        }
        case ActionTypes.APPLY_PROMO_CODE: {
            // Dummy promo code logic
            const discount = payload === 'PROMO10' ? 10 : 0
            const newTotal = calculateTotal(state.items)
            return {
                ...state,
                discount,
                totalAmount: newTotal - (newTotal * discount) / 100,
            }
        }
        default:
            return state
    }
}

export const CartProvider = ({ children }) => {
    const [cart, dispatch] = useReducer(cartReducer, initialState)

    return <CartContext.Provider value={{ cart, dispatch }}>{children}</CartContext.Provider>
}
