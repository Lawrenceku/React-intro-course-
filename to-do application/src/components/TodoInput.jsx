import { useState } from "react"


const TodoInput = ({onAdd})=>{
    const [text,setText] = useState("")

    function handleAdd(){
        if(!text) return 
        onAdd(text);
        setText("")
    }

return (
    <>
    <input 
    style={{width:"200px",}}
    value= {text}
    onChange={(e)=>{setText(e.target.value)}}
    placeholder="enter entry"
    />
    <button onClick={handleAdd}>Add</button>
    </>
)
}

export default TodoInput