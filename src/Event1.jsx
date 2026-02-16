import {useState} from 'react';
const Event1=()=>{

    const [num,setNum]=useState(0);

    const increment=()=>{
        setNum(num+1)
        }

    const decrement=()=>{
        if(num>0)
        setNum(num-1)
        }
    const  reset=()=>{
        setNum(0)
        }

    return(
        <div>
            <h3>{num}</h3>
            <button onClick={increment}>+</button>
             <button onClick={decrement}>-</button>
              <button onClick={reset}>clear</button>
        </div>
        )
    }
  export default Event1;