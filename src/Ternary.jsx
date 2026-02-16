
import Propertydis from './Propertydis.jsx'
import Five from './Five.jsx'
import {useState } from 'react'

let person={
name2:"chetu",
branch:"cs",
address:"Banglore"
}

let empolyee={
ename:"Jhanu",
dept:"It",
role:"Developer"
}

const Ternary=()=>{
const [data,setData]=useState(true);
return(
    <div>
        {data ? <Propertydis name1={person}/>:<Five ename1={empolyee}/>}
    </div>
    );
    }
export default Ternary;