import React, { useState } from 'react'

function Counter({value,increment}) {
    let [count,setCount]=useState(0);

    
  return (
    <div id='btn1'>
     
     <button onClick={()=>{increment(value)}}>{value}</button>
       
    </div>
  )
}

export default Counter;
