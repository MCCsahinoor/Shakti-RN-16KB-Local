import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface CartItem {
    id: string | number;
    ProductSku: string;
    ProductBrandName: string;
    ProductName: string;
    ProductShortDesc: string;
    ProductFullDesc: string;
    ProductType: string;
    PriceType: string;
    PriceDenominations: string;
    PriceMin: number;
    PriceMax: number;
    PriceCurrencyCode: string;
    PriceCurrencySymbol: string;
    PriceCurrencyNumericCode: number;
    ImgMobile: string;
    ImgThumbnail: string;
    ImgBase: string;
    ImgSmall: string;
    quantity: number;
    price: number;
    totalPrice: number;
    availableAmtInCart: number;
}

interface CartState {
    items: CartItem[];
}

const initialState: CartState = {
    items: [],
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action: PayloadAction<CartItem>) => {
            console.log('Redux: addToCart action received', action.payload);
            const existingItem = state.items.find(
                item => item.id === action.payload.id,
            );
            if (existingItem) {
                console.log('Redux: Item already exists, updating quantity');
                existingItem.quantity += action.payload.quantity;
                existingItem.totalPrice = existingItem.price * existingItem.quantity;
            } else {
                console.log('Redux: Adding new item to cart');
                state.items.push(action.payload);
            }
            console.log('Redux: Cart items after update:', state.items);
        },
        removeFromCart: (state, action: PayloadAction<string | number>) => {
            state.items = state.items.filter(item => item.id !== action.payload);
        },
        updateCartItemQuantity: (
            state,
            action: PayloadAction<{ id: string | number; quantity: number }>,
        ) => {
            const item = state.items.find(item => item.id === action.payload.id);
            if (item) {
                item.quantity = action.payload.quantity;
                item.totalPrice = item.price * item.quantity;
            }
        },
        incrementCartItem: (state, action: PayloadAction<string | number>) => {
            const item = state.items.find(item => item.id === action.payload);
            if (item) {
                item.quantity += 1;
                item.totalPrice = item.price * item.quantity;
            }
        },
        decrementCartItem: (state, action: PayloadAction<string | number>) => {
            const item = state.items.find(item => item.id === action.payload);
            if (item && item.quantity > 1) {
                item.quantity -= 1;
                item.totalPrice = item.price * item.quantity;
            }
        },
        clearCart: state => {
            state.items = [];
        },
    },
});

export const {
    addToCart,
    removeFromCart,
    updateCartItemQuantity,
    incrementCartItem,
    decrementCartItem,
    clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;

