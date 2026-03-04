import {useState,useEffect} from 'react';
const student=" ";

const Reactspring=()=>{
    const [data,setData]=useState([]);

    const stdData = async()=>{
        const response=await fetch(student)
        const newData=await response.json()
        setData(newData)
        };
    useEffect(()=>{
        stdData()
        },[])

    return(
        <div>
            {data,map((item=>{
                return(
                    <div>
                        <h3>{item.name}</h3>
                        <h3>{item.age}</h3>
                        </div>
                    )
                })
            }
        </div>
        )

    }
export default Reactspring;
