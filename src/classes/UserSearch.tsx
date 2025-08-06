// import React from 'react'

import { Component, type ReactNode } from "react";

interface user{
    
        name:string;
        age:number
    
}
interface userArrayOfObject{
    users:user[]

}
interface userSearchState{
    name:string;
    user:user|undefined
}




class UserSearch  extends Component <userArrayOfObject>{

     onBtnClick=()=>{
        const result=this.props.users.find((a)=>a.name===this.state.name)
        this.setState({user:result})

    }


    state:userSearchState={
        name:"",
        user:undefined
    }
    render(): ReactNode {
        const{name,user}=this.state
       return(
         <div>
        <h2>FindUser</h2>
        <input type="text" value={name} id=""  onChange={(e)=>this.setState({name:e.target.value})}/>
        <button onClick={this.onBtnClick} >Find</button>
        
            <ul>
          {user ? (
            <li>
              Name: {user.name}, Age: {user.age}
            </li>
          ) : (
            <li>User not found</li>
          )}
        </ul>
        
    </div>
       )
        
    }
    }

  


export default UserSearch