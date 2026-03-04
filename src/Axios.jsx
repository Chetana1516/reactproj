import axios from 'axios';
{useState,useEffect} from 'react';
const Axios=()=>{

    const [one,setOne]=useState[])

    useEffect(()=>{

        const demoData=async()=>{
            try{


            const response=await Axios.get("http://")
            setOne(response.data)
            alert("data fetch succesfully")
            }
        catch(error)
        {
            alert("data  fetch succesfully")
            }}

        demoData()

        },[])
    return(
        <div>
            {one.map(()=>{
                return(
                    <div>
                        <h4>{item.name}</h4>
                        </div>
                    )
                })}
    </div>
)
    }
export default Axios;