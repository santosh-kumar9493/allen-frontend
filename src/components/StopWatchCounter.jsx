import { useState ,useRef} from "react";

function StopWatchCounter() {
    let [counter,setCounter] = useState(0);
    let [running,setRunning] = useState(false);
    let intervalId = useRef();


    const startCounter = ()=>{
        if(running) return;
        setRunning(true);
       intervalId.current= setInterval(()=>{
            setCounter(counter => counter+1);
        },1000);
        console.log(intervalId, intervalId.current);

    }

    const stopCounter=()=>{
        clearInterval(intervalId.current);
        setRunning (false);
    }
    return (
        <>
            <button onClick = {startCounter}> start</button>
            {counter}
            <button onClick={stopCounter}>Stop</button>
        </>
    )


} 

export default StopWatchCounter;