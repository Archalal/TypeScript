// import React from 'react'

const EventComponent = () => {
    const onChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
        console.log(e);
        
    }
    const ondragstart=(e:React.DragEvent<HTMLDivElement>)=>{
        console.log("i me dragged" );
        console.log(e);
        
        
    }
  return (
    <div>
        <input type="text" onChange={onChange}
         />

         <div draggable onDragStart={(e)=>ondragstart(e)}>
drag me
         </div>
    </div>
  )
}

export default EventComponent