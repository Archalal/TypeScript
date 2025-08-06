import React from 'react'
import {Child} from './Child'
 

const Parent = () => {
  return (
    <Child color='red' onbtnClick={()=>console.log("ok")} >
        bye
        </Child >
    
  )
}
 
export default Parent