import { useState } from "react";
import Counter from "./Counter";
import Product from "./Product";

function Body(){
    const [items , setItems] = useState([
        { id:1,name:"Laptop",price:70000},
        { id:2,name:"Phone",price:7000},
        { id:3,name:"Charger",price:700}

    ])

    return (
        <>
        <h1> Blinkit body</h1>
       {/* <Counter />*/}
       <div >
        {
            items.map((item)=> <Product key={item.id} item = {item}></Product>)
        }
       </div>
        </>
    )
}

export default Body;
