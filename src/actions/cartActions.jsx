export const ActionTypes = {
    ADD_TO_CART: 'ADD_TO_CART',
    REMOVE_FROM_CART: 'REMOVE_FROM_CART',
    UPDATE_QUANTITY: 'UPDATE_QUANTITY',
    APPLY_PROMO_CODE: 'APPLY_PROMO_CODE',
}

export const addToCart = (product) => ({
    type: ActionTypes.ADD_TO_CART,
    payload: product,
})

export const removeFromCart = (product) => ({
    type: ActionTypes.REMOVE_FROM_CART,
    payload: product,
})

export const updateQuantity = (product, quantity) => ({
    type: ActionTypes.UPDATE_QUANTITY,
    payload: { ...product, quantity },
})

export const applyPromoCode = (code) => ({
    type: ActionTypes.APPLY_PROMO_CODE,
    payload: code,
})
