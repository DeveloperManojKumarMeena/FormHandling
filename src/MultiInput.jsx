import React, { useState } from "react";
import "./App.css"
function MultiInput() {
    const [FormData, setFormData] = useState({
        FirstName: "",
        LastName:"",
        Email:"",
        Mobile : "",
        Cuntry : ""

    })

const handelChange =(e)=>{
 
    const {name , value} = e.target ;

    setFormData((prev)=>({
        ...prev,
        [name] : value
    }))

}

const handelSubmit =(e)=>{
e.preventDefault()
console.log(FormData)
}

  return (
    <form onSubmit={handelSubmit}>
      <input type="text" name="FirstName" value={FormData.FirstName} onChange={handelChange} placeholder="FirstName" />
      <input type="text"name="LastName" value={FormData.LastNametName} onChange={handelChange} placeholder="LastName" />
      <input type="text" name="Email" value={FormData.Email} onChange={handelChange} placeholder="Email" />
      <input type="text" name="Mobile"  value={FormData.Mobile} onChange={handelChange} placeholder="Mobile NO" />
      <input type="text" name="Cuntry"  value={FormData.Cuntry} onChange={handelChange} placeholder="Cuntry" />
      <button type="submit">Submit</button>
    </form>
  );
}

export default MultiInput;
