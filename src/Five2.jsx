const array=[2,7,"chetu",{name:"chetana",age:25}]
const Five2=()=>{
    return(
        <div>
                {array.map((item)=>{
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
export default Five2;