import { useEffect, useState } from "react";

function Use_Effect() {
let [count,setCount] = useState(0);
let [color,setColor] = useState("green");

useEffect(() => {
    document.title = `Count : ${count} ${color}`;


},[count , color]);console.log("render");

let changeColor = () => {
    setColor(count => count === "green" ? "red" : "green");
};

let incCount = () =>{
    setCount(count+1);
};
let decCount = () =>{
    setCount(count-1);
};


     
    return (         
        <>             
            <h3 style = {{color : color}}> Count :{count} </h3>
            <button onClick={incCount}> Increase</button>
            <button onClick={decCount}> Decrease</button>
            <button onClick={changeColor}> ChangeColor</button>
        </>      
    ); 
} 

export default Use_Effect;
