import { useContext } from "react"
import { ProductContext } from "../App"
export default function Cart(){
    const {cartItem} = useContext(ProductContext);
    return (
        <>
        <h1> Total Item: {cartItem}</h1>
        </>
    )
}