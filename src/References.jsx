import {useRef} from 'react';
const References=()=>{
    const data=useRef("")

    const dataReader=(e)=>{
        e.preventDefault()


        console.log(data.current.value)
        }

    return(
        <div>
            <form onSubmit={dataReader}>
                <input  ref={data} type="text" placeholder="Enter data"/>
                <button type="submit">submit</button>
                </form>
         </div>

        )
    }
export default References;