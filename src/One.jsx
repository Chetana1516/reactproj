import Demo from './Demo.jsx';
const Two=()=>{
    return(
        <div>
        <h5>Nested Component</h5>
        <Three/>
        </div>
        )

    }
const Three=()=>{
    return(
        <h5>three component</h5>
        )

    }



function One()
{
  return(
      <div>
      <h2> hello react</h2>
       <h3> hello javascript</h3>
       <h3> Banglore</h3>
       <Two/>
       <Demo/>

       </div>
      )
}
export default One;