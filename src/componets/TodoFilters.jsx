import React from "react";
import { useNavigate } from "react-router-dom";

const TodoFilters = ()=>{

   const navigate = useNavigate();

  return(
  <div className="mt-10 flex justify-center">
    <div className=" rounded-2xl h-[40px] w-[40%] flex justify-evenly">
      <button onClick={()=>navigate('/all')} className="bg-gray-400 h-full w-[80px] font-semibold rounded-2xl">All</button>
      <button onClick={()=>navigate('/completed')} className="bg-gray-400 h-full w-[100px] font-semibold rounded-2xl">Completed</button>
      <button onClick={()=>navigate('/pending')} className="bg-gray-400 h-full w-[80px] font-semibold rounded-2xl">Pending</button>
    </div>
  </div>
);
}
export default TodoFilters;
