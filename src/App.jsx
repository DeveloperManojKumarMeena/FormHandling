import React, { useState } from 'react'
import './App.css'

function App() {
  const [Name, setName] = useState("")
  const [Email, setEmail] = useState("")
  const [Mobile, setMobile] = useState("")

  const SubmitHandler = (e) => {

    e.preventDefault() 

    console.log(`Name : ${Name}`)
    console.log(`Email : ${Email}`)
    console.log(`Mobile : ${Mobile}`)
  }

  return (
    <div>
 
      <form onSubmit={SubmitHandler}>
        <span>Name :</span>
        <input 
          type="text" 
          value={Name} //
          onChange={(e) => setName(e.target.value)} 
        /> 
        <br /><br />

        <span>Email :</span>
        <input 
          type="email" 
          value={Email} 
          onChange={(e) => setEmail(e.target.value)}
        /> 
        <br /><br />

        <span>Mobile :</span>
        <input 
          type="text" 
          value={Mobile} 
          onChange={(e) => setMobile(e.target.value)} 
        /> 
        <br /><br />

        
        <button type="submit">Submit</button>
      </form>
    </div>
  )
}

export default App