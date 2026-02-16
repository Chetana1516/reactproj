import {useState} from 'react';
const Event2=()=>{
    const [name,setName]=useState("");
    const [name1,setName1]=useState();
    const [age, setAge] = useState("");
    const [age1,setAge1]=useState();


    const getname=(e)=>
    {
        setName(e.target.value)
    }
    const getupdatedname=()=>
    {
        setName1(name)
    }

    const getage=(e)=>
    {
        setAge(e.target.value)
    }
    const getupdatedage=()=>
    {
        setAge1(age)
    }

    return (
        <div>
            <h3>My name is {name1}</h3>
            <h3>My age is {age1}</h3>

            <div>
                <input type="text" placeholder="Enter the name" onChange={getname}/>
                <button onClick={getupdatedname}> sumbmit</button>
            </div>

            <div>
                <input type="number" placeholder="Enter the age"  onChange={getage}/>
                    <button onClick={getupdatedage}> sumbmit</button>
            </div>
        </div>
    );
}

export default Event2;
