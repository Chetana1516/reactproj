import {array} from "./Seven.js";
const Five3=()=>{
    return(
        <div>
                {array.map((item)=>{
                return(
                    <div>
                        <h3>{item.name}</h3>
                         <h3>{item.username}</h3>
                         <h3>{item.address.street}</h3>
                    </div>

                    )
                })
            }
            </div>
        )
    }
export default Five3;