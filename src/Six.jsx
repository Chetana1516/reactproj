import {useState ,useEffect} from 'react'
const Six=()=>{

    const [data,setData]=useState("Banglore");


    useEffect(()=>{
        if(data === "Delhi")
        setData("Goa")
        else
        setData("Pondi")

        },[])
    return(
        <h4>{data}</h4>
        );
    }
export default Six;


//hooks