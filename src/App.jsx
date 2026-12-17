import React, { useState,useEffect} from 'react'
import './App.css'

const App = () => {
  const [time,settime]=useState(new Date())

   useEffect(()=>{

    const interval=
     setInterval (()=>{
      settime(new Date())
    },1000)

    return()=>
      clearInterval(interval)
    
   },[])

  return (
    <div className='clock'>

      <h1>digital clock</h1>
       <h2>{time.toLocaleTimeString()}</h2>
        <h3>{time.toDateString()}</h3>      
    </div>
  )
}

export default App
