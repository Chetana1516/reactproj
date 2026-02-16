import {useState,useEffect} from 'react';

const Inbuilt=()=>{

const[screensize,setScreenSize1]=useState({width:window.innerWidth,height:window.innerHeight})

    const updateSize=()=>{
        setScreenSize1({width:window.innerWidth,height:window.innerHeight})
        }

    useEffect(()=>{
        window.addEventListener("resize",updateSize)
        },[])

    return(
        <div>
            <h5>width:{screensize.width}</h5>
            <h5>height:{screensize.height}</h5>
         </div>
        );
    }
export default Inbuilt;