import React, { useEffect, useState } from 'react'

function UseEffect() {
    const [Count, setCount] = useState(0)

    useEffect(()=>{
        const updateCount = setInterval(()=>{
            console.log(Count)
            setCount(prev=>prev+1);
        },1000)
        return()=>clearInterval(updateCount)
    },[])
  return (
    <div>
        <p>Count : {Count}</p>
    </div>
  )
}

export default UseEffect