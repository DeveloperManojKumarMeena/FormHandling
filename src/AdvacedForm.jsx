import React, { useState } from "react";
import './App.css'

function AdvacedForm() {

    const [FormData, setFormData] = useState({
        Name : "",
        Gender : "",
        Cuntry : "",
        Agree : ""

    })
const handleChange = (e)=>{
    const {name , value,type,checked}= e.target
    setFormData((prev)=>({
        ...prev,
        [name] : type === "checked" ? checked : value
    }))
}

const handleSubmit = (e)=>{
e.preventDefault() 
console.log(FormData)

}



  return (
    <form onSubmit={handleSubmit}>
    <span>Name</span>  <input type="text" name="Name" value={FormData.Name}  onChange={handleChange} />
    <samp>Gender</samp>  <input type="radio" name="Gender" value="Male" checked={FormData.Gender=== "Male" } onChange={handleChange} /> <span>Male</span>
       <input type="radio" name="Gender" value="Female" checked={FormData.Gender=== "Female" } onChange={handleChange} /><span>female</span>
        <input type="radio" name="Gender" value="Other" checked={FormData.Gender=== "Other" } onChange={handleChange} /><span>Other's</span>
     
    <span>Cuntry</span>
    <select name="Cuntry" value={FormData.Cuntry} onChange={handleChange} >
        <option value="India">India</option>
        <option value="USA">USA</option>
        <option value="Pakiasthan">Pakisthan</option>
    </select>
    <input type="checkbox" name="Agree" checked={FormData.Agree } onChange={handleChange}  / ><span>I agree with</span>
      <button type="submit">Submit</button>
    </form>
  );
}

export default AdvacedForm;
