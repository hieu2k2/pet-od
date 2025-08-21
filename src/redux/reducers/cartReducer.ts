// cartReducer.ts
interface CartItem {
  id: number;
  name: string;
  status: string;
  image?: string;
  quantity: number; 
}

const initialState = {
  items: [] as CartItem[],
};

const cartReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const incomingItem = action.payload;
      const existingItem = state.items.find(item => item.id === incomingItem.id);

      if (existingItem) {
        return {
          ...state,
          items: state.items.map(item =>
            item.id === incomingItem.id
              ? { ...item, quantity: item.quantity + incomingItem.quantity }
              : item
          ),
        };
      } else {
        return {
          ...state,
          items: [...state.items, { ...incomingItem }],
        };
      }
    }


    case 'REMOVE_FROM_CART':
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload),
      };

    default:
      return state;
  }
};

export const addToCart = (pet: any) => ({
  type: 'ADD_TO_CART',
  payload: pet,
});

export const removeFromCart = (id: number) => ({
  type: 'REMOVE_FROM_CART',
  payload: id,
});

export default cartReducer;
