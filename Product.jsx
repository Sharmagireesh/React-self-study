
import { useState , useContext } from "react";
import { ProductContext } from "../App";

function Product ({item}){
    const [adddToCart,setAddToCart] = useState(false);
    const {cartItem ,setCartItem} = useContext(ProductContext);
    return (
        <>
        <h1> Name : {item.name}</h1>
        <h1> Price : {item.price}</h1>
        {
            adddToCart ? <button onClick={()=>
                {setAddToCart(false), setCartItem(cartItem=> cartItem-1)}
            }>Remove</button>:
            <button onClick={() => 
                {setAddToCart(true), setCartItem(cartItem=> cartItem+1)}}> Add</button>
        }

        </>
    )
}

export default Product;