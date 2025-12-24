import { useState } from "react";

const TodoInput = ({ addTodo }) => {
  const [todos, setTodos] = useState("");

  return (
    <div className="flex items-center gap-3 py-4">
      <input
        value={todos}
        onChange={(e) => setTodos(e.target.value)}
        className="flex-1 border border-gray-300 rounded-lg px-3 py-2
               focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded-lg
               hover:bg-blue-600 active:scale-95 transition"
        type="submit"
        onClick={() => {
          if(!todos.trim()) return;
          addTodo(todos);
          setTodos("");
        }}
      >
        Add
      </button>
    </div>
  );
};

export default TodoInput;
