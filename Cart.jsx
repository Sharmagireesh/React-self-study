import { useReducer } from 'react';

function reducer(state, action) {
    console.log('state', state);
    console.log('action', action);
    switch (action.type) {
        case 'ADD_ITEM': {
            
            const newItem = `Item ${state.length + 1}`; 
            return [...state, newItem];
        }
        case 'REMOVE_ITEM': {
            return state.filter((_, i) => i !== action.idx);
        }
        case 'CLEAR_CART': {
            return [];
        }
        default:
            return state;
    }
}

export default function Cart() {
    const [cart, dispatch] = useReducer(reducer, []);

    return (
        <>
            <div>
                <h2>Cart List</h2>
                <ul>
                    {cart.map((item, idx) => (
                        <li key={idx}>
                            {item}
                            &nbsp;
                            <button onClick={() => dispatch({ type: 'REMOVE_ITEM', idx: idx })}>
                                REMOVE
                            </button>
                        </li>
                    ))}
                </ul>
                <button onClick={() => dispatch({ type: 'ADD_ITEM' })}>
                    Add Item
                </button>
                &nbsp;
                
                <button onClick={() => dispatch({ type: 'CLEAR_CART' })}>
                    Clear Cart
                </button>
                <p>Total items: {cart.length}</p>
            </div>
        </>
    );
}
