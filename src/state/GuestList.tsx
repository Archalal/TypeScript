import React, { useState } from 'react'

const GuestList = () => {
    const[name,setName]=useState("")
    const[guesList,setGuestList]=useState<string[]>([])
    const onAddQuest=()=>{
        setGuestList([...guesList,name])
        setName("")

    }
  return (
    <div>
        <h2>GuestList</h2> 
        <input type="text" value={name} onChange={((e)=>setName(e.target.value))} />
        <button onClick={onAddQuest}>Add guest</button>

        <h4>list</h4>
        
           <ul>
          {
            guesList?.map((a,index)=>(
                <li key={index}>{a}</li>
            ))
          }
           </ul>
        
    </div>
  )
}

export default GuestList
