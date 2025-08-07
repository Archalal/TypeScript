import  { useEffect, useRef, useState } from 'react'


const user=[{
            name:"archa",age:20
        },{
            name:"meen",age:20
        }
    ]

const FindUser = () => {
    useEffect(()=>{
        if(!inputRef.current){
            return;
        }
        inputRef.current.focus()

    },[])
    const inputRef=useRef<HTMLInputElement | null>(null)
    const[name,setName]=useState("")
    const[result,setResult]=useState<{name:string,age:number} | undefined>()
     console.log(result);

    const findOne=()=>{
        const findOned=user.find((a)=>a.name==name)
       
       if(findOned){
         setResult(findOned)
       }
     
        
        

    }
  return (
    <div>
        <h2>FindUser</h2>
        <input type="text" name="" id="" 
        ref={inputRef}
         onChange={(e)=>setName(e.target.value)}/>
        <button onClick={findOne}>Find</button>
        
            <ul>
            {
                result && <li>
                    name:{result.name},age:{result.age}
                </li>
            }
        </ul>
        
    </div>
  )
}

export default FindUser