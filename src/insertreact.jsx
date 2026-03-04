import {useState} from 'react';

const insertreact=()=>{

    const [name,setName]=useState("")

    const [age,setAge]=useState("")
     const details={name,age}


     const personData=async (e)=>{
         e.preventDefault();
         const response=await fetch("http://localhost:",{
             method:"Post",
             headers:{
                 "Content-Type":"Application/json"
                 },
             bodu:json.stringify(details)
             })

         }
}


return(
    <div>
        <form onSubmit={personData}>
        <label>Name: </label>
        <input type="text" onChange={(e)=>setName(e.target.value)}/><br/>
        <label>Age: </label>
                <input type="number" onChange={(e)=>setAge(e.target.value)}/><br/>
                <button type="submit" >submit</button>
                </form>
                </div>

    )