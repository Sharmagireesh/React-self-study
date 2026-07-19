import { useRef } from "react";
import { useState } from "react";

//stopwatch with start button , stop, restart
function StopWatch(){
    const [time,setTime] = useState(0);
    const intervalIdRef = useRef(null);//it is only created once 


    function watchStart(){
        if(intervalIdRef.current!=null){
        return;
        }
        
        
        intervalIdRef.current = setInterval(()=>{
        setTime(time=>time+1);

    },1000);
}

function watchStop(){
    clearInterval(intervalIdRef.current);
    intervalIdRef.current = null;

}

function watchReset(){
    clearInterval(intervalIdRef.current);
    intervalIdRef.current = null;
    setTime(0);

}




    return (
        <>
        <h1> Stopwatch: {time}</h1>
        <button onClick={watchStart}>Start</button>
        <button onClick={watchStop}>Stop</button>
        <button onClick={watchReset}>Reset</button>
        </>
    );
}
export default StopWatch;