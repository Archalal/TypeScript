// import Parent from "./props/Parent"
// import EventComponent from "./event/EventComponent"
// import FindUser from "./state/FindUser"
// import GuestList from "./state/GuestList"

import UserSearch from "./classes/UserSearch"



function App() {
  const users=[{
            name:"archa",age:20
        },{
            name:"meen",age:20
        }
    ]
 

  return (
    <>
  {/* <Parent />            */}
  {/* <GuestList />  */}
  {/* <FindUser /> */}
     {/* <EventComponent /> */}
     <UserSearch  users={users}/>
    </>
  )
}

export default App
