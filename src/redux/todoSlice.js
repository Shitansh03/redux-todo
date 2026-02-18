import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  todoTitle: "",
  todoText: "",
}

export const todoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
   TitleDedo : (state,action)=>{
    state.todoTitle = action.payload
   },

   TextDedo : (state,action)=>{
    state.todoText = action.payload
   },

   ResetKrdo : (state,action)=>{
    state.todoTitle = "";
    state.todoText = "";
   }
  },
})

// Action creators are generated for each case reducer function
export const {TitleDedo, TextDedo, ResetKrdo} = todoSlice.actions

export default todoSlice.reducer