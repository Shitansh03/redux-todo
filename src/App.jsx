import React from "react";
import Header from "./componets/header";
import TodoInput from "./componets/todoInput";
import TodoFilters from "./componets/todoFilters";
import TodoDescription from "./componets/todoDescription";

const App = () => {
  return (
    <div>
      <Header />
      <TodoInput />
      <TodoFilters />
      <TodoDescription />
    </div>
  );
};
export default App;
