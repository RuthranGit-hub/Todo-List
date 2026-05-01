function TodoItem({ todo, toggleTodo, deleteTodo }){
    return(
        <div className="todo-item">
            <div className="left">
            <input type="checkbox"
            checked={todo.completed}
            onChange={()=>toggleTodo(todo.id)}/>

            <span className={todo.completed ? "done":""}>
                {todo.text}
            </span>
            </div>
            <button onClick={()=> deleteTodo(todo.id)}>X</button>
        </div>
    )
}

export default TodoItem