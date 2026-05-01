import React from 'react'

function TodoInput({addText}){
const[text,setText]=React.useState("")
//console.log(text)
function handleAdd(){
    if(!text.trim()) return;
    addText(text)
    setText(" ")
    //console.log("text add")
}
return (
    <div className='input-box'>
        <input type='text'
        value={text}
        onChange={(e)=> setText(e.target.value)}
        placeholder="Add a task" />
        <button onClick={handleAdd}>Add</button>
        
    </div>
)
}

export default TodoInput