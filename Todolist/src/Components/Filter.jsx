function Filter({ setFilter, clearTodos, todos }){
    const itemsLeft = todos.filter(t => !t.completed).length;
    return(
        <div className="filter">
            <button onClick={() => setFilter("all")}>All</button>
            <button onClick={() => setFilter("active")}>Active</button>
            <button onClick={() => setFilter("completed")}>Completed</button>

            <p>{itemsLeft}</p>
            <button onClick={clearTodos}>Clear</button>
        </div>
    )
}

export default Filter