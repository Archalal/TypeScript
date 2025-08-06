interface propsData{
    color:string;
    onbtnClick():void;
     children?: React.ReactNode;
}

export const Child = ({color,onbtnClick,children}:propsData) => {
    console.log(color);
    
  return (
    <div>Child {color}
    <button onClick={onbtnClick}>   click</button>   {children}</div>
   
  )
}

export const ChildAsFC:React.FC<propsData>=({color})=>{
     return (
    <div>Child {color}</div>
  )
    
}