import { useState } from "react";
import InputItem from "./components/todo-input";
import TodoList from "./components/todo-list";
import TodoFilter from "./components/todo-filter";

function App() {
  const [todos, setTodos] = useState([]);

  const [filter, setFilter] = useState("all");

  const addTodo = (title) => {
    const newTodo = {
      id: crypto.randomUUID(),
      title,
      completed: false,
    };
    setTodos([...todos, newTodo]);
  };

  const deleteTodo = (id) => {
    const newList = todos.filter((todo) => todo.id !== id);
    setTodos(newList);
  };

  const toggleTodo = (id) => {
    const targetTodo = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed };
      }
    });
    setTodos(targetTodo);
  };

  const handleFilterChange = (e) => {
    setFilter(e.target.value);
  };

  const filterTodos = todos.filter((todo) => {
    if (filter === "completed") return todo.completed;
    if (filter === "not_completed") return !todo.completed;

    return true;
  });

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6">
        <h1 className="w-full max-w-md bg-white rounded-xl shadow-lg p-6">
          TODO LIST APP
        </h1>
        <div className="space-y-4">
          <InputItem addTodo={addTodo} />
          <TodoFilter filter={filter} filterTodo={handleFilterChange} />
          <TodoList
            todos={todos}
            deleteTodo={deleteTodo}
            toggleTodo={toggleTodo}
            filterTodos={filterTodos}
          />
        </div>
      </div>
    </main>
  );
}

export default App;
