import React, { useState, useEffect } from "react";
import {useSelector, useDispatch} from 'react-redux'
import { TitleDedo } from "../redux/todoSlice";


const TodoInput = ()=>{

    const [userTitle, setUserTitle] = useState("");

    const Title = useSelector((e)=>e.todo.todoTitle)
    
    const dispatch = useDispatch()
    const handleSave = ()=>{
        dispatch(TitleDedo(userTitle));
        setUserTitle("");
    }


    return(
        <div className=" flex justify-center">
            <div className="flex justify-evenly w-[50%] mt-10">
                <input type="text"
                    value={userTitle}
                    onChange={(e)=>setUserTitle(e.target.value)}
                    placeholder="Enter todo's title"
                    className="p-4 font-semibold rounded-2xl h-8 w-[40%] bg-gray-400" />
                <button onClick={handleSave} className="bg-gray-400 h-8 w-[60px] rounded-2xl font-semibold">save</button>
            </div>
        </div>
    )
}
export default TodoInput