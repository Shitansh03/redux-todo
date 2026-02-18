import React, { useEffect, useState } from "react";
import Header from "../componets/header";
import TodoFilters from "../componets/todoFilters";

const CompletedTodos = () => {

    const [todos, setTodos] = useState([]);

    useEffect(() => {
        const savedTodos = JSON.parse(localStorage.getItem("todos")) || []
        setTodos(savedTodos)
    }, [])

    return (
        <div>
            <Header />
            <TodoFilters />

            <div className="mt-10 mx-auto w-[500px] h-[500px] p-5 bg-gray-400 rounded-2xl flex break-words overflow-hidden">
                {
                    todos.length === 0 ?
                        (<p className="flex text-center font-bold">NO Completed Todos Available</p>)
                        :
                        (
                            <ul className="flex flex-col gap-3">
                                {todos.filter((e) => e.completed).map((todo, index) => (
                                    <li key={index}>
                                        <div className="flex items-center gap-3">
                                            <input type="checkbox" checked readOnly/>
                                            <b className="max-w-20">{todo.title}</b>
                                            <p>:</p>
                                            <p>{todo.text}</p>
                                        </div>
                                    </li>
                                ))
                                }
                            </ul>
                        )
                }
            </div>
        </div>
    )
}
export default CompletedTodos