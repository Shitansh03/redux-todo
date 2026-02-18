import React, { useEffect, useState } from "react";
import Header from "../componets/header";
import TodoFilters from "../componets/todoFilters";

const AllTodos = () => {

    const [todos, setTodos] = useState([]);

    useEffect(()=>{
       const savedTodos = JSON.parse(localStorage.getItem("todos")) || [];
       setTodos(savedTodos);
    },[])

    const toggleCheckbox = (index)=>{
        const updateTodos = [...todos];
        updateTodos[index].completed = !updateTodos[index].completed;
        setTodos(updateTodos);
        localStorage.setItem("todos", JSON.stringify(updateTodos))
    }

    return (
        <div>
            <Header />
            <TodoFilters />

            <div className="mt-10 mx-auto w-[500px] h-[500px] p-5 bg-gray-400 rounded-2xl flex break-words overflow-hidden">

                {
                    todos.length === 0
                        ?
                        (<p className="flex text-center font-bold">No todos Available</p>)
                        :
                        (<ul className="flex flex-col gap-3">
                            {todos.map((currentTodo, index) => (
                                <li key={index}>
                                    <div className="flex items-center gap-3">
                                        <input type="checkbox" checked={currentTodo.completed} onChange={()=>toggleCheckbox(index)}/>
                                        <b className="max-w-20">{currentTodo.title}</b>
                                        <p>:</p>
                                        <p 
                                        className={currentTodo.completed ? "line-through" : ""}>{currentTodo.text}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                        )
                }

            </div>
        </div>
    )
}
export default AllTodos