const TodoItem = ({ todo, deleteTodo, toggleTodo }) => {
  return (
    <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
        className="w-4 h-4 accent-blue-500 cursor-pointer"
      />
      <label
        className={`flex-1 ${
          todo.completed ? "line-through text-red-500" : "text-gray-800"
        }`}
      >
        {todo.title}
      </label>
      <button
        className="text-red-500 hover:text-red-700 font-medium"
        onClick={() => {
          deleteTodo(todo.id);
        }}
      >
        Delete
      </button>
    </div>
  );
};

export default TodoItem;
