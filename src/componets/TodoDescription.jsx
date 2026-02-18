import React, { useState } from "react";

import { useDispatch, useSelector } from 'react-redux';
import { TextDedo, TitleDedo } from "../redux/todoSlice";


const TodoDescription = () => {

    const [textTodo, setTextTodo] = useState("");
  
    const Title = useSelector((e) => e.todo.todoTitle)
    const titleDispatch = useDispatch();

    const text = useSelector((e) => (e.todo.todoText))
    const textDispatch = useDispatch();

    const AddTodo = () => {
        textDispatch(TextDedo(textTodo))
        titleDispatch(TitleDedo())
        setTextTodo("")


        const newTodo = {
            title: Title,
            text: textTodo,
            completed: false,
        }

        const oldTodos = JSON.parse(localStorage.getItem("todos")) || [];
        oldTodos.push(newTodo)

        localStorage.setItem("todos", JSON.stringify(oldTodos))
        
    }

    return (
        <div className="mt-10 flex justify-center">
            <div className="flex justify-center">
                <div className="flex flex-col ">
                    <p className="font-bold text-center">{Title}</p>
                    <textarea
                        value={textTodo}
                        onChange={(e) => setTextTodo(e.target.value)}
                        placeholder="enter ur todo"
                        rows={15}
                        className="w-[500px] p-5 bg-gray-400 rounded-2xl"
                    />
                    <button
                        onClick={AddTodo}
                        className="w-[500px] p-2 font-bold bg-gray-400 rounded-2xl mt-4"
                    >Add Todo</button>
                </div>
            </div>
        </div>
    );
}
export default TodoDescription;
